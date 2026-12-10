import { Module } from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { UsersDeleteService } from './services/usersDelete.service.js';
import { UsersUpdateService } from './services/usersUpdate.service.js';
import { UsersFindService } from './services/usersFind.service.js';
import { UsersCreateService } from './services/usersCreate.service.js';
import { PrismaUsersRepositoryModule } from './repositories/prismaUserRepository.module.js';
import { HashGatewayModule } from '../shared/infra/gateways/hash.module.js';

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
