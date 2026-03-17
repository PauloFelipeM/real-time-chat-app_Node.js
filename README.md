# Chat WebSocket

Real-time chat application built with Node.js, TypeScript, and WebSocket (`ws`), following SOLID principles and clean architecture.

## Architecture

```
src/
├── domain/           # Entities and port interfaces (no external dependencies)
├── application/      # Use cases (depends only on domain)
├── infrastructure/   # Adapters: in-memory repositories, WebSocket server
├── presentation/     # Protocol handlers (translates WS messages → use cases)
└── main.ts           # Composition root (wires all layers together)
```

**Dependency flow:** `main.ts` → `presentation` → `application` → `domain` ← `infrastructure`

## Getting Started

### Prerequisites

- Node.js 20+

### Install

```bash
npm install
```

### Run (development)

```bash
npm run dev
```

### Build & run (production)

```bash
npm run build
npm start
```

## Usage

1. Start the server (`npm run dev`)
2. Open `public/index.html` in a browser
3. Enter a username and click **Join**
4. Open another browser tab to simulate a second user
5. Send messages — they appear in real-time across all connected clients

The WebSocket server runs on `ws://localhost:3000` by default. Set the `PORT` environment variable to change it.

## Protocol

Clients send JSON messages over WebSocket:

| Type | Payload | Description |
|---|---|---|
| `join` | `{ "type": "join", "username": "alice" }` | Join the chat |
| `message` | `{ "type": "message", "content": "hello" }` | Send a message |

Server responses:

| Type | Description |
|---|---|
| `system` | Join/leave notifications |
| `message` | Chat message with `username`, `content`, `timestamp` |
| `error` | Validation errors |
