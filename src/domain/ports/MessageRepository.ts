import type { Message } from "../entities/Message.js";

export interface MessageRepository {
  save(message: Message): void;
  findAll(): Message[];
}
