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

  findOne(id: number) {
    return this.usersRepository.findById(id.toString());
  }
}