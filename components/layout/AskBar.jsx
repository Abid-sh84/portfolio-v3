"use client";

// The "Ask anything" bar at the bottom of every page. It grows on hover or focus.
// Questions go to app/api/ask, which answers only about Abid.
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowUp, Mic } from "lucide-react";
import { contact } from "@/lib/site";

// The conversation id exists only after the visitor accepts.
const ID_KEY = "ask-conversation-id";
const ID_EVENT = "ask-consent";
const subscribe = (onChange) => {
  window.addEventListener(ID_EVENT, onChange);
  return () => window.removeEventListener(ID_EVENT, onChange);
};
const readId = () => localStorage.getItem(ID_KEY);
const accept = () => {
  const day = new Date().toLocaleDateString("en-CA"); // 2026-01-31, so saved chats sort by date
  localStorage.setItem(ID_KEY, `${day}-${Math.random().toString(36).slice(2, 10).padEnd(8, "0")}`);
  window.dispatchEvent(new Event(ID_EVENT));
};

export default function AskBar({ hidden }) {
  const [text, setText] = useState("");
  const [chat, setChat] = useState([]); // [{ question, answer }]
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [declined, setDeclined] = useState(false);
  const conversationId = useSyncExternalStore(subscribe, readId, () => null);
  const log = useRef(null);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [chat, open]);

  const send = async (e) => {
    e.preventDefault();
    const question = text.trim();
    if (!question || busy) return;
    if (!conversationId) return setDeclined(false); // ask first, keeping what was typed
    const history = chat.filter((turn) => turn.ok);
    setText("");
    setOpen(true);
    setBusy(true);
    setChat([...chat, { question }]);

    let turn;
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history, conversationId }),
      });
      turn = { question, answer: (await res.json()).reply, ok: res.ok };
    } catch {
      turn = { question, answer: "I couldn't connect. Please try again, or email me.", ok: false };
    }
    setChat([...chat, turn]);
    setBusy(false);
  };

  return (
    <div className={`ask ${hidden ? "ask-hidden" : ""}`}>
      {open && (
        <div className="ask-chat">
          <div className="ask-head">
            <a href={contact.email}>Email me</a>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
          </div>
          <div className="ask-log" ref={log} role="log" aria-live="polite">
            {chat.map((turn, i) => (
              <div key={i} className="ask-turn">
                <p className="ask-q">{turn.question}</p>
                <p className="ask-a">{turn.answer || "Thinking…"}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      <form className={`ask-box ${text ? "filled" : ""}`} onSubmit={send}>
        {!conversationId && !declined && (
          // preventDefault keeps the textarea focused, so the box stays open while tapping
          <div className="ask-consent" onPointerDown={(e) => e.preventDefault()}>
            <p>To chat, we store a conversation ID on this device and save your messages.</p>
            <button type="button" onClick={accept}>Accept</button>
            <button type="button" onClick={() => setDeclined(true)}>Not now</button>
          </div>
        )}
        <div className="ask-row">
          <Image src={contact.avatar} alt="" width={34} height={34} />
          <textarea
            value={text}
            rows={1}
            maxLength={300}
            placeholder="Ask anything…"
            aria-label="Ask anything about my work"
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) send(e);
              if (e.key === "Escape") e.target.blur();
            }}
          />
        </div>
        <div className="ask-tools">
          <small>Gemini AI, can be wrong. No private info.</small>
          <button type="button" className="ask-mic" disabled title="Voice is coming soon" aria-label="Voice input, coming soon">
            <Mic size={17} />
          </button>
          <button type="submit" className="ask-send" disabled={busy || !text.trim()} aria-label="Send">
            <ArrowUp size={18} />
          </button>
        </div>
      </form>
    </div>
  );
}
