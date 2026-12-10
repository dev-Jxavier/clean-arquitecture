import { Injectable } from "@nestjs/common";
import { CreateUserDto } from "../dto/create-user.dto.js";
import { UsersRepository } from "../repositories/users.repository.js";
import { HashGateway } from "../../shared/application/gateways/hash.gateway.js";
import { EmailAlreadyInUseError } from "../../shared/application/errors/email-already-in-use.error.js";

@Injectable()
export class UsersCreateService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly hashGateway: HashGateway
  ) { }
  
  async create(createUserDto: CreateUserDto) {
    const alreadyExists = await this.usersRepository.findByEmail(createUserDto.email);

    if (alreadyExists) {
      throw new EmailAlreadyInUseError(createUserDto.email);
    }

    const hashedPassword = await this.hashGateway.hash(createUserDto.password);

    const user = await this.usersRepository.create({
      ...createUserDto,
      password: hashedPassword
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email
    };
  }
}