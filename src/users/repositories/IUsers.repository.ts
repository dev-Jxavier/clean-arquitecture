import { CreateUserDto } from "../dto/create-user.dto.js";
import { UpdateUserDto } from "../dto/update-user.dto.js";
import { User } from "../entities/user.entity.js";

export abstract class IUsersRepository {
    abstract create(data: CreateUserDto): Promise<string> 

    abstract findAll(): Promise<Omit<User, 'password'>[]> 

    abstract findById(id: string): Promise<Omit<User, 'password'> | null> 

    abstract update(id: string, data: UpdateUserDto): Promise<string> 

    abstract delete(id: string): Promise<void> 
}