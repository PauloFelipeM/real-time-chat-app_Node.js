import { User } from "../../domain/entities/User.js";
import type { UserRepository } from "../../domain/ports/UserRepository.js";

export class JoinChat {
  constructor(private readonly userRepository: UserRepository) {}

  execute(username: string): User {
    const user = new User(username);
    this.userRepository.add(user);
    return user;
  }
}
