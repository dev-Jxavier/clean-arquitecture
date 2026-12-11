import { Module } from '@nestjs/common';
import { UsersController } from './infra/http/users.controller.js';
import { DeleteUserUseCase } from './application/use-cases/delete-user.use-case.js';
import { UpdateUserUseCase } from './application/use-cases/update-user.use-case.js';
import { FindAllUsersUseCase } from './application/use-cases/find-all-users.use-case.js';
import { FindOneUserUseCase } from './application/use-cases/find-one-user.use-case.js';
import { ChangeUserPasswordUseCase } from './application/use-cases/change-user-password.use-case.js';
import { CreateUserUseCase } from './application/use-cases/create-user.use-case.js';
import { HashGatewayModule } from '../shared/infra/gateways/hash-gateway.module.js';
import { PrismaUsersRepositoryModule } from './infra/database/prisma-users-repository.module.js';

@Module({
  imports: [PrismaUsersRepositoryModule, HashGatewayModule],
  controllers: [UsersController],
  providers: [
    CreateUserUseCase,
    DeleteUserUseCase,
    UpdateUserUseCase,
    FindAllUsersUseCase,
    FindOneUserUseCase,
    ChangeUserPasswordUseCase
  ],
})
export class UsersModule {}
