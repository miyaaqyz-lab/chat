import type { ChatMessage } from "../types";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import UserList from "./UserList";

interface Props {
  username: string;
  connected: boolean;
  messages: ChatMessage[];
  users: string[];
  typingUsers: Set<string>;
  onSend: (text: string) => void;
  onTyping: (isTyping: boolean) => void;
}

export default function ChatRoom({
  username,
  connected,
  messages,
  users,
  typingUsers,
  onSend,
  onTyping,
}: Props) {
  return (
    <div className="chat-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <span className="sidebar-logo">💬</span>
          <span className="sidebar-title">Chat</span>
        </div>
        <UserList users={users} currentUser={username} />
      </aside>
      <main className="chat-main">
        <header className="chat-header">
          <div>
            <h2># general</h2>
            <span className={connected ? "status online" : "status offline"}>
              {connected ? "● Connected" : "● Reconnecting…"}
            </span>
          </div>
          <span className="header-user">Signed in as <strong>{username}</strong></span>
        </header>
        <MessageList messages={messages} currentUser={username} typingUsers={typingUsers} />
        <MessageInput onSend={onSend} onTyping={onTyping} disabled={!connected} />
      </main>
    </div>
  );
}
