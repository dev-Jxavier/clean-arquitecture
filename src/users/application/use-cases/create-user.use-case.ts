import { Injectable } from "@nestjs/common";
import { UsersRepository } from "../repositories/users.repository.js";
import { HashGateway } from "../../../shared/application/gateways/hash.gateway.js";
import { EmailAlreadyInUseError } from "../errors/email-already-in-use.error.js";
import { User } from "../../domain/user.entity.js";

export type CreateUserInput = Omit<User, 'id'>;
export type CreateUserOutput = Omit<User, 'password'>;

@Injectable()
export class CreateUserUseCase {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly hashGateway: HashGateway
  ) { }
  
  async execute(data: CreateUserInput): Promise<CreateUserOutput> {
    const alreadyExists = await this.usersRepository.findByEmail(data.email);

    if (alreadyExists) {
      throw new EmailAlreadyInUseError(data.email);
    }

    const hashedPassword = await this.hashGateway.hash(data.password);

    const user = await this.usersRepository.create({
      ...data,
      password: hashedPassword
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email
    };
  }
}