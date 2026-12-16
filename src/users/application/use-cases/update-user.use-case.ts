import { Injectable } from "@nestjs/common";
import { UsersRepository } from "../repositories/users.repository.js";
import { User } from "../../domain/user.entity.js";
import { UserNotFoundError } from "../errors/user-not-found.error.js";

export type UpdateUserInput = Partial<Omit<User, 'password' | 'id'>>;
export type UpdateUserOutput = void;

@Injectable()
export class UpdateUserUseCase {
  constructor(
    private readonly usersRepository: UsersRepository,
  ) { }

  async execute(id: string, data: UpdateUserInput): Promise<UpdateUserOutput> {
    const user = await this.usersRepository.findById(id);

    if (!user) {
      throw new UserNotFoundError;
    }

    return this.usersRepository.update(
      id,
      { name: data.name ?? user.name, email: data.email ?? user.email }
    );
  }

}