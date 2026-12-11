import { Module } from '@nestjs/common';
import { UsersController } from './infra/http/users.controller.js';
import { DeleteUserUseCase } from './application/use-cases/delete-user.use-case.js';
import { UpdateUserUseCase } from './application/use-cases/update-user.use-case.js';
import { FindAllUserUseCase } from './application/use-cases/find-all-user.use-case.js';
import { FindOneUserUseCase } from './application/use-cases/find-one-user.use-case.js';
import { UpdatePasswordUserUseCase } from './application/use-cases/update-password-user.use-case.js';
import { CreateUserUseCase } from './application/use-cases/create-user.use-case.js';
import { HashGatewayModule } from '../shared/infra/gateways/hash.module.js';
import { PrismaUsersRepositoryModule } from './infra/database/prismaUserRepository.module.js';

@Module({
  imports: [PrismaUsersRepositoryModule, HashGatewayModule],
  controllers: [UsersController],
  providers: [
    CreateUserUseCase,
    DeleteUserUseCase,
    UpdateUserUseCase,
    FindAllUserUseCase,
    FindOneUserUseCase,
    UpdatePasswordUserUseCase
  ],
})
export class UsersModule {}
