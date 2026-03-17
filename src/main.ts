import { InMemoryUserRepository } from "./infrastructure/repositories/InMemoryUserRepository.js";
import { InMemoryMessageRepository } from "./infrastructure/repositories/InMemoryMessageRepository.js";
import { JoinChat } from "./application/usecases/JoinChat.js";
import { SendMessage } from "./application/usecases/SendMessage.js";
import { LeaveChat } from "./application/usecases/LeaveChat.js";
import { ChatHandler } from "./presentation/handlers/ChatHandler.js";
import { WebSocketServerAdapter } from "./infrastructure/websocket/WebSocketServer.js";

const PORT = Number(process.env.PORT) || 3000;

// Infrastructure
const userRepo = new InMemoryUserRepository();
const messageRepo = new InMemoryMessageRepository();

// Use cases
const joinChat = new JoinChat(userRepo);
const sendMessage = new SendMessage(messageRepo, userRepo);
const leaveChat = new LeaveChat(userRepo);

// Presentation
const chatHandler = new ChatHandler(joinChat, sendMessage, leaveChat);

// Wire WebSocket server
const server = new WebSocketServerAdapter(PORT, chatHandler);
chatHandler.setBroadcast(server.broadcast.bind(server));

console.log(`Chat server ready on ws://localhost:${PORT}`);
console.log(`Open public/index.html in your browser to test`);
