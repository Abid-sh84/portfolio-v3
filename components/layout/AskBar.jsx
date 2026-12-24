"use client";

// The "Ask anything" bar at the bottom of every page. It grows on hover or focus.
// Design only for now: connect your model inside send().
import { useState } from "react";
import Image from "next/image";
import { ArrowUp, Mic } from "lucide-react";
import { contact } from "@/lib/site";

export default function AskBar({ hidden }) {
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    // TODO: send `text` to the model and show its reply here
    setSent(true);
    setText("");
  };

  return (
    <div className={`ask ${hidden ? "ask-hidden" : ""}`}>
      {sent && (
        <p className="ask-note" role="status">
          <span>AI chat is coming soon. Until then, <a href={contact.email}>email me</a>.</span>
          <button type="button" onClick={() => setSent(false)} aria-label="Close">×</button>
        </p>
      )}
      <form className={`ask-box ${text ? "filled" : ""}`} onSubmit={send}>
        <div className="ask-row">
          <Image src={contact.avatar} alt="" width={34} height={34} />
          <textarea
            value={text}
            rows={1}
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
          <small>AI assistant. Answers can be wrong.</small>
          <button type="button" className="ask-mic" disabled title="Voice is coming soon" aria-label="Voice input, coming soon">
            <Mic size={17} />
          </button>
          <button type="submit" className="ask-send" disabled={!text.trim()} aria-label="Send">
            <ArrowUp size={18} />
          </button>
        </div>
      </form>
    </div>
  );
}
