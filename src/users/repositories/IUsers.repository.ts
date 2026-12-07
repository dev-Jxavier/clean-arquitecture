import { User } from "../entities/user.entity.js";

export abstract class IUsersRepository {
    abstract create(data: Omit<User, 'id'>): Promise<User> 

    abstract findAll(): Promise<Omit<User, 'password'>[]> 

    abstract findById(id: string): Promise<Omit<User, 'password'> | null> 

    abstract update(id: string, data: Omit<User, 'password' | 'id'>): Promise<void> 

    abstract delete(id: string): Promise<void> 
}