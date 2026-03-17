import { randomUUID } from "node:crypto";

export class User {
  public readonly id: string;
  public readonly username: string;
  public readonly joinedAt: Date;

  constructor(username: string, id?: string) {
    this.id = id ?? randomUUID();
    this.username = username;
    this.joinedAt = new Date();
  }
}
