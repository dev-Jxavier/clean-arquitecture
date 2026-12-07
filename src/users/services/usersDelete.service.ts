import { Injectable } from "@nestjs/common";
import { IUsersRepository } from "../repositories/IUsers.repository.js";

@Injectable()
export class UsersDeleteService {
  constructor(private readonly usersRepository: IUsersRepository) { }

  remove(id: string) {
    return this.usersRepository.delete(id);
  }
}