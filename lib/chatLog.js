// Saves chats to Upstash Redis, one list per conversation: chat:<conversation id>.
// Server only. Does nothing until the two KV_REST_API_* variables are set.
const KEEP_SECONDS = 60 * 60 * 24 * 90; // a chat is deleted 90 days after its last message

export async function saveTurn(id, question, answer) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return;

  const time = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  const key = `chat:${id}`;
  try {
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify([
        ["RPUSH", key, JSON.stringify({ time, question, answer })],
        ["EXPIRE", key, KEEP_SECONDS],
      ]),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`Upstash ${res.status}`);
    const failed = (await res.json()).find((item) => item.error);
    if (failed) throw new Error(failed.error);
  } catch (error) {
    console.error("chat log:", error.message); // a failed save never breaks the chat
  }
}
