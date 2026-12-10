import { Injectable } from "@nestjs/common";
import { UsersRepository } from "../repositories/users.repository.js";

@Injectable()
export class UsersDeleteService {
  constructor(private readonly usersRepository: UsersRepository) { }

  remove(id: string) {
    return this.usersRepository.delete(id);
  }
}