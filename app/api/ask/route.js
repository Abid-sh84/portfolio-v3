// Answers the "Ask anything" bar with Gemini. The key stays on the server:
// set GEMINI_API_KEY in .env.local, and in your host's environment variables.
import { after } from "next/server";
import { systemPrompt } from "@/lib/askContext";
import { saveTurn } from "@/lib/chatLog";

const URL = "https://generativelanguage.googleapis.com/v1beta/interactions";
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

// Protects the free quota. Kept in memory, so it resets when the server restarts
// and each serverless instance counts on its own.
const PER_MINUTE = 5;
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  if (hits.size > 1000) hits.clear();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  if (recent.length >= PER_MINUTE) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

const reply = (text, status = 200) => Response.json({ reply: text }, { status });
const clip = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const question = clip(body?.question, 300);
  if (!question) return reply("Type a question first.", 400);

  const key = process.env.GEMINI_API_KEY;
  if (!key) return reply("AI chat isn't set up yet. Please email me instead.", 503);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return reply("Too many questions at once. Try again in a minute.", 429);

  // Only chats from visitors who accepted carry an id. Saving happens after the reply is sent.
  const id = /^[a-z0-9-]{8,40}$/.test(body.conversationId) ? body.conversationId : null;
  const answerWith = (text, status) => {
    if (id) after(() => saveTurn(id, question, text));
    return reply(text, status);
  };

  // Earlier turns go in as plain text so follow-up questions make sense.
  const history = (Array.isArray(body.history) ? body.history : [])
    .slice(-4)
    .map((turn) => `Visitor: ${clip(turn?.question, 300)}\nAssistant: ${clip(turn?.answer, 600)}`)
    .join("\n");
  const input = history ? `Earlier chat, for context only:\n${history}\n\nNew question: ${question}` : question;

  try {
    const res = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key, "Api-Revision": "2026-05-20" },
      body: JSON.stringify({
        model: MODEL,
        store: false,
        system_instruction: systemPrompt(),
        input,
        generation_config: { max_output_tokens: 800, thinking_level: "minimal" },
      }),
      signal: AbortSignal.timeout(20_000),
    });

    if (res.status === 429) return answerWith("Today's free AI limit is used up. Please email me instead.", 429);
    if (!res.ok) throw new Error(`Gemini ${res.status}: ${(await res.text()).slice(0, 300)}`);

    const data = await res.json();
    const answer = (data.steps || [])
      .filter((step) => step.type === "model_output")
      .flatMap((step) => step.content || [])
      .filter((part) => part.type === "text")
      .map((part) => part.text)
      .join("")
      .trim();
    if (!answer) throw new Error(`Gemini returned no text (status ${data.status})`);

    return answerWith(answer);
  } catch (error) {
    console.error("ask:", error.message);
    return answerWith("I couldn't answer that just now. Please try again, or email me.", 502);
  }
}
