import { useEffect, useRef } from "react";
import type { ChatMessage } from "../types";

interface Props {
  messages: ChatMessage[];
  currentUser: string;
  typingUsers: Set<string>;
}

function formatTime(ts: number) {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function MessageList({ messages, currentUser, typingUsers }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typingUsers]);

  const typing = [...typingUsers];

  return (
    <div className="message-list">
      {messages.length === 0 && (
        <p className="empty-state">No messages yet — say hello! 👋</p>
      )}
      {messages.map((m) =>
        m.system ? (
          <div key={m.id} className="system-message">
            {m.text}
          </div>
        ) : (
          <div
            key={m.id}
            className={`message-row ${m.username === currentUser ? "own" : ""}`}
          >
            <span className="avatar">{m.username.slice(0, 1).toUpperCase()}</span>
            <div className="bubble-wrap">
              <div className="bubble-meta">
                <span className="bubble-username">{m.username}</span>
                <span className="bubble-time">{formatTime(m.timestamp)}</span>
              </div>
              <div className="bubble">{m.text}</div>
            </div>
          </div>
        ),
      )}
      {typing.length > 0 && (
        <div className="typing-indicator">
          {typing.join(", ")} {typing.length === 1 ? "is" : "are"} typing
          <span className="dots">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
