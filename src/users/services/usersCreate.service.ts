import { Injectable } from "@nestjs/common";
import { CreateUserDto } from "../dto/create-user.dto.js";
import { IUsersRepository } from "../repositories/IUsers.repository.js";

@Injectable()
export class UsersCreateService {
  constructor(private readonly usersRepository: IUsersRepository) { }
  
  create(createUserDto: CreateUserDto) {
    return this.usersRepository.create(createUserDto);
  }
}