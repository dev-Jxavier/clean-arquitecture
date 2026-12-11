import { Module } from "@nestjs/common";
import { PrismaUsersRepository } from "./prisma-users.repository.js";
import { UsersRepository } from "../../application/repositories/users.repository.js";

@Module({
    imports: [],
    providers: [{provide: UsersRepository,  useClass: PrismaUsersRepository }],
    exports: [UsersRepository]
})
export class PrismaUsersRepositoryModule { }