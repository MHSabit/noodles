import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';

@Controller('user')
export class UserController {

    constructor(
        private readonly userService: UserService,
    )
    { }

    @Get(':id')
    getUserById(@Param('id') id: string): string {
        return `Hello World! ${id}`;
    }

    @Get('')
    getAllUsers() {
        return 'This action returns all users';
    }

    @Post()
    async ser(@Body() createUserDto: CreateUserDto) {  
        return await this.userService.createUser(createUserDto);
    }
}
