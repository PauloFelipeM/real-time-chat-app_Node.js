import type { UserRepository } from "../../domain/ports/UserRepository.js";

export class LeaveChat {
  constructor(private readonly userRepository: UserRepository) {}

  execute(userId: string): string | undefined {
    const user = this.userRepository.findById(userId);
    if (user) {
      this.userRepository.remove(userId);
      return user.username;
    }
    return undefined;
  }
}
