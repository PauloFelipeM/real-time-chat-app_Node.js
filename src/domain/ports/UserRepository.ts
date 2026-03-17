import type { User } from "../entities/User.js";

export interface UserRepository {
  add(user: User): void;
  remove(userId: string): void;
  findById(userId: string): User | undefined;
  findAll(): User[];
}
