import { useRef, useState } from "react";
import type { FormEvent } from "react";

interface Props {
  onSend: (text: string) => void;
  onTyping: (isTyping: boolean) => void;
  disabled: boolean;
}

export default function MessageInput({ onSend, onTyping, disabled }: Props) {
  const [text, setText] = useState("");
  const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isTypingSent = useRef(false);

  function handleChange(value: string) {
    setText(value);
    if (!isTypingSent.current) {
      onTyping(true);
      isTypingSent.current = true;
    }
    if (typingTimeout.current) clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => {
      onTyping(false);
      isTypingSent.current = false;
    }, 1500);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText("");
    if (typingTimeout.current) clearTimeout(typingTimeout.current);
    if (isTypingSent.current) {
      onTyping(false);
      isTypingSent.current = false;
    }
  }

  return (
    <form className="message-input" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder={disabled ? "Reconnecting…" : "Type a message and press Enter"}
        value={text}
        maxLength={1000}
        onChange={(e) => handleChange(e.target.value)}
        disabled={disabled}
      />
      <button type="submit" disabled={disabled || !text.trim()}>
        Send
      </button>
    </form>
  );
}
