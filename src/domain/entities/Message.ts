import { randomUUID } from "node:crypto";

export class Message {
  public readonly id: string;
  public readonly userId: string;
  public readonly username: string;
  public readonly content: string;
  public readonly timestamp: Date;

  constructor(userId: string, username: string, content: string) {
    this.id = randomUUID();
    this.userId = userId;
    this.username = username;
    this.content = content;
    this.timestamp = new Date();
  }
}
