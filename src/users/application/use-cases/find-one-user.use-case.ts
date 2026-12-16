import { Injectable } from "@nestjs/common";
import { User } from "../../domain/user.entity.js";
import { UsersRepository } from "../repositories/users.repository.js";
import { UserNotFoundError } from "../errors/user-not-found.error.js";

export type FindOneUserOutput = Omit<User, "password">;

@Injectable()
export class FindOneUserUseCase {
  constructor(private readonly usersRepository: UsersRepository) { }

  async execute(id: string): Promise<FindOneUserOutput> {
    const user = await this.usersRepository.findById(id);

    if (!user) {
      throw new UserNotFoundError;
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email
    };
  }
}