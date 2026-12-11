import { Injectable } from "@nestjs/common";
import { UsersRepository } from "../repositories/users.repository.js";
import { UserNotFoundError } from "../../shared/application/errors/user-not-found.error.js";

@Injectable()
export class UsersDeleteService {
  constructor(private readonly usersRepository: UsersRepository) { }

  async remove(id: string): Promise<void> {
    const user = await this.usersRepository.findById(id);

    if (!user) {
      throw new UserNotFoundError;
    }

    return this.usersRepository.delete(id);
  }
}