import { User } from "../../domain/user.entity.js";
import { UsersRepository } from "../../application/repositories/users.repository.js";

export class PrismaUsersRepository implements UsersRepository {
    constructor() {}

    create(data: Omit<User, 'id'>): Promise<User> {
        throw new Error("Method not implemented.");
    }

    findAll(): Promise<Omit<User, "password">[]> {
        throw new Error("Method not implemented.");
    }

    findById(id: string): Promise<Omit<User, "password"> | null> {
        throw new Error("Method not implemented.");
    }

    findByEmail(email: string): Promise<Omit<User, "password"> | null> {
        throw new Error("Method not implemented.");
    }

    update(id: string, data: Omit<User, 'id'>): Promise<void> {
        throw new Error("Method not implemented.");
    }

    delete(id: string): Promise<void> {
        throw new Error("Method not implemented.");
    }
}