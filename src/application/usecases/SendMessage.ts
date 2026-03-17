import { Message } from "../../domain/entities/Message.js";
import type { MessageRepository } from "../../domain/ports/MessageRepository.js";
import type { UserRepository } from "../../domain/ports/UserRepository.js";

export class SendMessage {
  constructor(
    private readonly messageRepository: MessageRepository,
    private readonly userRepository: UserRepository,
  ) {}

  execute(userId: string, content: string): Message {
    const user = this.userRepository.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }
    const message = new Message(user.id, user.username, content);
    this.messageRepository.save(message);
    return message;
  }
}
