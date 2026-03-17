import type { WebSocket } from "ws";
import type { JoinChat } from "../../application/usecases/JoinChat.js";
import type { SendMessage } from "../../application/usecases/SendMessage.js";
import type { LeaveChat } from "../../application/usecases/LeaveChat.js";
import type { ConnectionHandler } from "../../infrastructure/websocket/WebSocketServer.js";

type IncomingMessage =
  | { type: "join"; username: string }
  | { type: "message"; content: string };

export class ChatHandler implements ConnectionHandler {
  private socketUserMap = new Map<WebSocket, string>();
  private broadcast!: (data: string, exclude?: WebSocket) => void;

  constructor(
    private readonly joinChat: JoinChat,
    private readonly sendMessage: SendMessage,
    private readonly leaveChat: LeaveChat,
  ) {}

  setBroadcast(fn: (data: string, exclude?: WebSocket) => void): void {
    this.broadcast = fn;
  }

  onConnection(_socket: WebSocket): void {
    // Wait for "join" message before registering the user
  }

  onMessage(socket: WebSocket, raw: string): void {
    let parsed: IncomingMessage;
    try {
      parsed = JSON.parse(raw);
    } catch {
      socket.send(JSON.stringify({ type: "error", message: "Invalid JSON" }));
      return;
    }

    switch (parsed.type) {
      case "join":
        this.handleJoin(socket, parsed.username);
        break;
      case "message":
        this.handleMessage(socket, parsed.content);
        break;
      default:
        socket.send(JSON.stringify({ type: "error", message: "Unknown message type" }));
    }
  }

  onClose(socket: WebSocket): void {
    const userId = this.socketUserMap.get(socket);
    if (userId) {
      const username = this.leaveChat.execute(userId);
      this.socketUserMap.delete(socket);
      if (username) {
        this.broadcast(
          JSON.stringify({ type: "system", message: `${username} left the chat` }),
        );
      }
    }
  }

  private handleJoin(socket: WebSocket, username: string): void {
    if (!username?.trim()) {
      socket.send(JSON.stringify({ type: "error", message: "Username is required" }));
      return;
    }

    const user = this.joinChat.execute(username.trim());
    this.socketUserMap.set(socket, user.id);

    socket.send(JSON.stringify({ type: "system", message: `Welcome, ${user.username}!` }));
    this.broadcast(
      JSON.stringify({ type: "system", message: `${user.username} joined the chat` }),
      socket,
    );
  }

  private handleMessage(socket: WebSocket, content: string): void {
    const userId = this.socketUserMap.get(socket);
    if (!userId) {
      socket.send(JSON.stringify({ type: "error", message: "You must join first" }));
      return;
    }
    if (!content?.trim()) return;

    const message = this.sendMessage.execute(userId, content.trim());
    this.broadcast(
      JSON.stringify({
        type: "message",
        id: message.id,
        username: message.username,
        content: message.content,
        timestamp: message.timestamp.toISOString(),
      }),
    );
  }
}
