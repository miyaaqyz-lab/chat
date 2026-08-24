# AGENTS.md

## Cursor Cloud specific instructions

This repo is a real-time chat app with two Node.js processes.

### Setup

```bash
npm install && npm run install:all
```

### Run

```bash
npm run dev
```

- API/WebSocket server: http://localhost:3001 (`GET /api/health` returns `{"status":"ok"}`)
- Web client: http://localhost:5173 (Vite dev server, proxies `/api` to the server)

### Verify

- `curl http://localhost:3001/api/health`
- Open http://localhost:5173 in a browser, join with a username, send a message. Open a second window with another username to confirm real-time delivery.

### Caveats

- No Docker is available in this environment; both processes run directly on Node 22.
- Message history is in-memory only — it resets when the server restarts.
- The client build (`npm run build`) also runs `tsc --noEmit`; keep the TypeScript clean.
