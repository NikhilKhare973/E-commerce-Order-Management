import { IsEmail, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiProperty({
    example: 'Nikhil Khare',
    // description: 'Full name of the user',
  })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({
    example: 'nikhil.khare@example.com',
    // description: 'Email address of the user',
  })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiProperty({
    example: 'password123',
    // description: 'Password of the user',
  })
  @IsString()
  @IsOptional()
  password?: string;

  @ApiProperty({
    example: 'Address - 123, Main Street, City, Country',
  })
  @IsString()
  @IsOptional()
  readonly address!: string;
}
