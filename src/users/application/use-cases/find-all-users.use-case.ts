import { Injectable } from "@nestjs/common";
import { UsersRepository } from "../repositories/users.repository.js";
import { User } from "../../domain/user.entity.js";

export type FindAllUsersOutput = Omit<User, "password">[];

@Injectable()
export class FindAllUsersUseCase {
  constructor(
    private readonly usersRepository: UsersRepository
  ) { }

  async execute(): Promise<FindAllUsersOutput> {
    const users = await this.usersRepository.findAll();
    return users.map((user) => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });
  }
}