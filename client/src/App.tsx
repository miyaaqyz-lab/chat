import { useEffect, useState } from "react";
import { socket } from "./socket";
import type { ChatMessage, JoinAck, TypingEvent } from "./types";
import JoinScreen from "./components/JoinScreen";
import ChatRoom from "./components/ChatRoom";

export default function App() {
  const [username, setUsername] = useState<string | null>(null);
  const [connected, setConnected] = useState(socket.connected);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [users, setUsers] = useState<string[]>([]);
  const [typingUsers, setTypingUsers] = useState<Set<string>>(new Set());

  useEffect(() => {
    function onConnect() {
      setConnected(true);
    }
    function onDisconnect() {
      setConnected(false);
    }
    function onHistory(history: ChatMessage[]) {
      setMessages(history);
    }
    function onMessage(msg: ChatMessage) {
      setMessages((prev) => [...prev.slice(-199), msg]);
      setTypingUsers((prev) => {
        if (!prev.has(msg.username)) return prev;
        const next = new Set(prev);
        next.delete(msg.username);
        return next;
      });
    }
    function onUsers(list: string[]) {
      setUsers(list);
    }
    function onTyping({ username: name, isTyping }: TypingEvent) {
      setTypingUsers((prev) => {
        const next = new Set(prev);
        if (isTyping) next.add(name);
        else next.delete(name);
        return next;
      });
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("history", onHistory);
    socket.on("message", onMessage);
    socket.on("users", onUsers);
    socket.on("typing", onTyping);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("history", onHistory);
      socket.off("message", onMessage);
      socket.off("users", onUsers);
      socket.off("typing", onTyping);
    };
  }, []);

  function join(name: string): Promise<JoinAck> {
    return new Promise((resolve) => {
      if (!socket.connected) socket.connect();
      socket.emit("join", name, (ack: JoinAck) => {
        if (ack.ok && ack.username) setUsername(ack.username);
        resolve(ack);
      });
    });
  }

  function sendMessage(text: string) {
    socket.emit("message", text);
  }

  function sendTyping(isTyping: boolean) {
    socket.emit("typing", isTyping);
  }

  if (!username) {
    return <JoinScreen onJoin={join} />;
  }

  return (
    <ChatRoom
      username={username}
      connected={connected}
      messages={messages}
      users={users}
      typingUsers={typingUsers}
      onSend={sendMessage}
      onTyping={sendTyping}
    />
  );
}
