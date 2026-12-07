import { Module } from "@nestjs/common";
import { PrismaUsersRepository } from "./prismaUser.repository.js";
import { IUsersRepository } from "./IUsers.repository.js";

@Module({
    imports: [],
    providers: [{ useClass: PrismaUsersRepository, provide: IUsersRepository }],
    exports: [IUsersRepository]
})
export class PrismaUsersRepositoryModule { }