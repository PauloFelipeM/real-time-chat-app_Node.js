import type { Message } from "../../domain/entities/Message.js";
import type { MessageRepository } from "../../domain/ports/MessageRepository.js";

export class InMemoryMessageRepository implements MessageRepository {
  private messages: Message[] = [];

  save(message: Message): void {
    this.messages.push(message);
  }

  findAll(): Message[] {
    return [...this.messages];
  }
}
