import { Injectable } from "@nestjs/common";
import { UsersRepository } from "../repositories/users.repository.js";
import { User } from "../../domain/user.entity.js";

export type FindUserOutput = Omit<User, "password">;
export type FindallUsersOutput = Omit<User, "password">[];

@Injectable()
export class UsersFindService {
  constructor(
    private readonly usersRepository: UsersRepository
  ) {}

  findAll(): Promise<FindallUsersOutput> {
    return this.usersRepository.findAll();
  }

  findOne(id: string): Promise<FindUserOutput | null> {
    return this.usersRepository.findById(id);
  }
}