import { IsString, IsEmail, MinLength, min } from 'class-validator';

export class CreateUserDto {
  @IsString()
  // @MinLength(3)
  // username: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  userRole: string;
}