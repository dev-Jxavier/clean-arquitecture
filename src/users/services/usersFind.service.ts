import { Injectable } from "@nestjs/common";
import { UsersRepository } from "../repositories/users.repository.js";

@Injectable()
export class UsersFindService {
  constructor(
    private readonly usersRepository: UsersRepository
  ) {}

  findAll() {
    return this.usersRepository.findAll();
  }

  findOne(id: string) {
    return this.usersRepository.findById(id);
  }
}