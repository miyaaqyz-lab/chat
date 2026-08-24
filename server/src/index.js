import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import cors from "cors";
import crypto from "node:crypto";

const PORT = process.env.PORT || 3001;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";
const MAX_HISTORY = 200;

const app = express();
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: CLIENT_ORIGIN,
    methods: ["GET", "POST"],
  },
});

/** @type {{id: string, username: string, text: string, timestamp: number}[]} */
const messages = [];
/** @type {Map<string, {username: string, joinedAt: number}>} */
const users = new Map();

function systemMessage(text) {
  return {
    id: crypto.randomUUID(),
    username: "system",
    text,
    timestamp: Date.now(),
    system: true,
  };
}

function pushMessage(msg) {
  messages.push(msg);
  if (messages.length > MAX_HISTORY) messages.shift();
  return msg;
}

function userList() {
  return [...users.values()].map((u) => u.username);
}

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime(),
    users: users.size,
    messages: messages.length,
    timestamp: Date.now(),
  });
});

app.get("/api/messages", (_req, res) => {
  res.json({ messages });
});

io.on("connection", (socket) => {
  socket.on("join", (username, ack) => {
    const name = String(username || "").trim().slice(0, 24);
    if (!name) {
      ack?.({ ok: false, error: "Username is required" });
      return;
    }
    if (userList().some((u) => u.toLowerCase() === name.toLowerCase())) {
      ack?.({ ok: false, error: "Username is already taken" });
      return;
    }
    users.set(socket.id, { username: name, joinedAt: Date.now() });
    socket.emit("history", messages);
    socket.emit("users", userList());
    socket.broadcast.emit("users", userList());
    const notice = pushMessage(systemMessage(`${name} joined the chat`));
    io.emit("message", notice);
    ack?.({ ok: true, username: name });
  });

  socket.on("message", (text, ack) => {
    const user = users.get(socket.id);
    const body = String(text || "").trim().slice(0, 1000);
    if (!user || !body) {
      ack?.({ ok: false });
      return;
    }
    const msg = pushMessage({
      id: crypto.randomUUID(),
      username: user.username,
      text: body,
      timestamp: Date.now(),
      system: false,
    });
    io.emit("message", msg);
    ack?.({ ok: true, id: msg.id });
  });

  socket.on("typing", (isTyping) => {
    const user = users.get(socket.id);
    if (!user) return;
    socket.broadcast.emit("typing", { username: user.username, isTyping: !!isTyping });
  });

  socket.on("disconnect", () => {
    const user = users.get(socket.id);
    if (!user) return;
    users.delete(socket.id);
    io.emit("users", userList());
    const notice = pushMessage(systemMessage(`${user.username} left the chat`));
    io.emit("message", notice);
  });
});

httpServer.listen(PORT, () => {
  console.log(`[chat-server] listening on http://localhost:${PORT}`);
});
