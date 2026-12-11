import { Injectable } from "@nestjs/common";
import { HashGateway } from "../../../shared/application/gateways/hash.gateway.js";
import { UserNotFoundError } from "../errors/user-not-found.error.js";
import { UsersRepository } from "../repositories/users.repository.js";

export type ChangeUserPasswordInput = {
  newPassword: string;
};

@Injectable()
export class ChangeUserPasswordUseCase {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly hashGateway: HashGateway
  ) { }

  async execute(id: string, { newPassword }: ChangeUserPasswordInput): Promise<void> {
    const user = await this.usersRepository.findById(id);
    
    if (!user) {
      throw new UserNotFoundError();
    }

    const hashedPassword = await this.hashGateway.hash(newPassword);
    await this.usersRepository.update(id, { password: hashedPassword });
  }
}