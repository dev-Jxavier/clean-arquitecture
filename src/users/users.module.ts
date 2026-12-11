import { Module } from '@nestjs/common';
import { UsersController } from './infra/http/users.controller.js';
import { UsersDeleteService } from './application/use-cases/usersDelete.service.js';
import { UsersUpdateService } from './application/use-cases/usersUpdate.service.js';
import { UsersFindService } from './application/use-cases/usersFind.service.js';
import { UsersCreateService } from './application/use-cases/usersCreate.service.js';
import { HashGatewayModule } from '../shared/infra/gateways/hash.module.js';
import { PrismaUsersRepositoryModule } from './infra/database/prismaUserRepository.module.js';

@Module({
  imports: [PrismaUsersRepositoryModule, HashGatewayModule],
  controllers: [UsersController],
  providers: [
    UsersCreateService, 
    UsersFindService, 
    UsersUpdateService, 
    UsersDeleteService
  ],
})
export class UsersModule {}
