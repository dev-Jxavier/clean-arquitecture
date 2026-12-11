import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersCreateService } from '../../application/use-cases/usersCreate.service.js';
import { UsersDeleteService } from '../../application/use-cases/usersDelete.service.js';
import { UsersFindService } from '../../application/use-cases/usersFind.service.js';
import { UsersUpdateService } from '../../application/use-cases/usersUpdate.service.js';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersCreateService: UsersCreateService,
    private readonly usersFindService: UsersFindService,
    private readonly usersUpdateService: UsersUpdateService,
    private readonly usersDeleteService: UsersDeleteService
  ) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersCreateService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.usersFindService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersFindService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersUpdateService.update(id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersDeleteService.remove(id);
  }
}
