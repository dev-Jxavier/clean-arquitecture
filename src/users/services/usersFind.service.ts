import { Injectable } from "@nestjs/common";
import { IUsersRepository } from "../repositories/IUsers.repository.js";

@Injectable()
export class UsersFindService {
  constructor(
    private readonly usersRepository: IUsersRepository
  ) {}

  findAll() {
    return this.usersRepository.findAll();
  }

  findOne(id: string) {
    return this.usersRepository.findById(id);
  }
}