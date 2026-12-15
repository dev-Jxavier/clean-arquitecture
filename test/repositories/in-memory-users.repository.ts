import { UsersRepository } from "../../src/users/application/repositories/users.repository.js";
import { User } from "../../src/users/domain/user.entity.js";
import { randomUUID } from "node:crypto";

export class InMemoryUsersRepository extends UsersRepository {
    public users: User[] = [];

    async create(data: Omit<User, 'id'>): Promise<User> {
        const id = randomUUID();
        const user: User = { ...data, id };
        this.users.push(user);
        return user;
    }

    async findAll(): Promise<User[]> {
        return this.users;
    }

    async findById(id: string): Promise<User | null> {
        return this.users.find(user => user.id === id) || null;
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.users.find(user => user.email === email) || null;
    }

    async update(id: string, data: Partial<Omit<User, 'id'>>): Promise<void> {
        const userIndex = this.users.findIndex(user => user.id === id);
        if (userIndex === -1) return;
        this.users[userIndex] = { ...this.users[userIndex], ...data };
    }

    async delete(id: string): Promise<void> {
        this.users = this.users.filter(user => user.id !== id);
    }
}