import { useState } from "react";
import type { FormEvent } from "react";
import type { JoinAck } from "../types";

interface Props {
  onJoin: (name: string) => Promise<JoinAck>;
}

export default function JoinScreen({ onJoin }: Props) {
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Please enter a username");
      return;
    }
    setPending(true);
    setError(null);
    const ack = await onJoin(trimmed);
    setPending(false);
    if (!ack.ok) setError(ack.error ?? "Could not join");
  }

  return (
    <div className="join-screen">
      <form className="join-card" onSubmit={handleSubmit}>
        <div className="join-logo">💬</div>
        <h1>Welcome to Chat</h1>
        <p className="join-subtitle">Pick a username to start chatting in real time.</p>
        <input
          autoFocus
          type="text"
          placeholder="Username"
          value={name}
          maxLength={24}
          onChange={(e) => setName(e.target.value)}
          disabled={pending}
        />
        {error && <p className="join-error">{error}</p>}
        <button type="submit" disabled={pending || !name.trim()}>
          {pending ? "Joining…" : "Join chat"}
        </button>
      </form>
    </div>
  );
}
