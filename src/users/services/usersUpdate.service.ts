import { Injectable } from "@nestjs/common";
import { UsersRepository } from "../repositories/users.repository.js";
import { HashGateway } from "../../shared/application/gateways/hash.gateway.js";
import { User } from "../entities/user.entity.js";
import { UserNotFoundError } from "../../shared/application/errors/user-not-found.error.js";

@Injectable()
export class UsersUpdateService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly hashGateway: HashGateway
  ) { }

  async update(id: string, updateUserDto: Partial<Omit<User, 'password' | 'id'>>) {
    const user = await this.usersRepository.findById(id);

    if (!user) {
      throw new UserNotFoundError;
    }

    return this.usersRepository.update(id, updateUserDto);
  }

  async updatePassword(id: string, newPassword: string) {
    const hashedPassword = await this.hashGateway.hash(newPassword);
    await this.usersRepository.update(id, { password: hashedPassword });
  }
}