import { Body, Controller, Post } from '@nestjs/common';
import { LoginDto } from './dtos/log-in.dtos';
import { AuthService } from './auth.service';
import { create } from 'domain';
import { CreateUserDto } from '../user/dto/create-user.dto';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
    ) {}  
    
 @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

    @Post('signup')
    async signup(@Body() createUserDto: CreateUserDto) {
      return  await this.authService.signup(createUserDto);
    }
}
