import { Injectable } from "@nestjs/common";
import { IUsersRepository } from "../repositories/IUsers.repository.js";

@Injectable()
export class UsersUpdateService {
  constructor(
    private readonly usersRepository: IUsersRepository
  ) {}

  update(id: number, updateUserDto: any) {
    return this.usersRepository.update(id.toString(), updateUserDto);
  }
}