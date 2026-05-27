import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 'Nikhil Khare',
    // description: 'Full name of the user',
  })
  @IsString()
  readonly name!: string;

  @ApiProperty({
    example: 'Nikhil@User.com',
  })
  @IsEmail()
  readonly email!: string;

  @ApiProperty({
    example: '123456',
    minLength: 6,
  })
  @IsString()
  @MinLength(6)
  readonly password!: string;

  @ApiProperty({
    example: 'Address - 123, Main Street, City, Country',
  })
  @IsString()
  readonly address!: string;
}
