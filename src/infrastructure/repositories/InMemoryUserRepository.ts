import type { User } from "../../domain/entities/User.js";
import type { UserRepository } from "../../domain/ports/UserRepository.js";

export class InMemoryUserRepository implements UserRepository {
  private users = new Map<string, User>();

  add(user: User): void {
    this.users.set(user.id, user);
  }

  remove(userId: string): void {
    this.users.delete(userId);
  }

  findById(userId: string): User | undefined {
    return this.users.get(userId);
  }

  findAll(): User[] {
    return Array.from(this.users.values());
  }
}
