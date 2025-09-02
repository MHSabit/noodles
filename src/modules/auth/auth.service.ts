import { Injectable } from '@nestjs/common';
import { LoginDto } from './dtos/log-in.dtos';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { User } from '../user/users.entity';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { UserService } from '../user/user.service';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,

        private readonly userService : UserService,
    ) {}


    async login(loginDto: LoginDto) {
        const user = await this.userRepository.findOne({
            where: { email: loginDto.email },
        });

        if (!user) {
            return { message: 'Invalid email or password.' };
        }

        const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
        if (!isPasswordValid) {
            return { message: 'Invalid email or password.' };
        }

        return {
            message: 'Login successful',
            user: {
                id: user.id,
                email: user.email,
                userRole: user.userRole,
            },
        };
    }

    async signup(user : CreateUserDto) {
        return this.userService.createUser(user);
    }
}
