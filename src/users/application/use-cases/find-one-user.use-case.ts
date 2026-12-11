import { Injectable } from "@nestjs/common";
import { User } from "../../domain/user.entity.js";
import { UsersRepository } from "../repositories/users.repository.js";

export type FindOneUserOutput = Omit<User, "password">;

@Injectable()
export class FindOneUserUseCase {
  constructor(private readonly usersRepository: UsersRepository) { }

  async execute(id: string): Promise<FindOneUserOutput | null> {
    return await this.usersRepository.findById(id);
  }
}