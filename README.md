# chat

A real-time chat application.

- **Server** — Node.js + Express + Socket.IO (`server/`, port **3001**). In-memory message history (last 200 messages), presence list, and typing indicators.
- **Client** — Vite + React + TypeScript (`client/`, port **5173**). Modern dark UI with join screen, live user list, message bubbles, and typing indicator.

## Prerequisites

- Node.js 20+ and npm

## Setup

```bash
npm run install:all   # installs server/ and client/ dependencies
npm install           # root dev tooling (concurrently)
```

## Run (development)

```bash
npm run dev
```

This starts both processes:

| Process | URL |
| --- | --- |
| API + WebSocket server | http://localhost:3001 |
| Web client (Vite dev server) | http://localhost:5173 |

Open http://localhost:5173 in two browser windows, join with different usernames, and chat in real time.

Run each process separately if you prefer:

```bash
npm run dev:server
npm run dev:client
```

## Verify the server

```bash
curl http://localhost:3001/api/health
# => {"status":"ok", ...}
```

## Production build

```bash
npm run build    # type-checks and builds the client to client/dist/
npm start        # runs the server
```

## Configuration

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3001` | Server listen port |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Allowed CORS origin on the server |
| `VITE_SERVER_URL` | `http://localhost:3001` | Server URL used by the client |

## Project layout

```
server/
  src/index.js        # Express routes + Socket.IO event handlers
client/
  src/App.tsx         # Socket wiring + screen switching
  src/components/     # JoinScreen, ChatRoom, MessageList, MessageInput, UserList
  src/socket.ts       # Socket.IO client singleton
```
