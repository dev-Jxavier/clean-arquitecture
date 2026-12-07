import { CreateUserDto } from "../dto/create-user.dto.js";
import { UpdateUserDto } from "../dto/update-user.dto.js";
import { User } from "../entities/user.entity.js";
import { IUsersRepository } from "./IUsers.repository.js";

export class PrismaUsersRepository implements IUsersRepository {
    constructor() {}

    create(data: CreateUserDto): Promise<string> {
        throw new Error("Method not implemented.");
    }
    findAll(): Promise<Omit<User, "password">[]> {
        throw new Error("Method not implemented.");
    }
    findById(id: string): Promise<Omit<User, "password"> | null> {
        throw new Error("Method not implemented.");
    }
    update(id: string, data: UpdateUserDto): Promise<string> {
        throw new Error("Method not implemented.");
    }
    delete(id: string): Promise<void> {
        throw new Error("Method not implemented.");
    }
}