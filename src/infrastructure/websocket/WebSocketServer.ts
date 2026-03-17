import { WebSocketServer as WSServer, WebSocket } from "ws";

export interface ConnectionHandler {
  onConnection(socket: WebSocket): void;
  onMessage(socket: WebSocket, data: string): void;
  onClose(socket: WebSocket): void;
}

export class WebSocketServerAdapter {
  private wss: WSServer;

  constructor(port: number, private handler: ConnectionHandler) {
    this.wss = new WSServer({ port });

    this.wss.on("connection", (socket) => {
      this.handler.onConnection(socket);

      socket.on("message", (raw) => {
        this.handler.onMessage(socket, raw.toString());
      });

      socket.on("close", () => {
        this.handler.onClose(socket);
      });
    });

    console.log(`WebSocket server listening on ws://localhost:${port}`);
  }

  broadcast(data: string, exclude?: WebSocket): void {
    for (const client of this.wss.clients) {
      if (client.readyState === WebSocket.OPEN && client !== exclude) {
        client.send(data);
      }
    }
  }

  broadcastAll(data: string): void {
    for (const client of this.wss.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    }
  }
}
