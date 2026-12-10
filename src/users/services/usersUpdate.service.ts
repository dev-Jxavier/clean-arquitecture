import { Injectable } from "@nestjs/common";
import { UsersRepository } from "../repositories/users.repository.js";

@Injectable()
export class UsersUpdateService {
  constructor(
    private readonly usersRepository: UsersRepository
  ) {}

  update(id: string, updateUserDto: any) {
    return this.usersRepository.update(id, updateUserDto);
  }
}