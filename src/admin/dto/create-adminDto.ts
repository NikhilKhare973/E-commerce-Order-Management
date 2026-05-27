import { IsEmail, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAdminDto {
  @ApiProperty({
    example: 'Nikhil Admin',
  })
  @IsString()
  readonly name!: string;

  @ApiProperty({
    example: 'nikhil@Admin.com',
  })
  @IsEmail()
  @IsString()
  readonly email!: string;

  @ApiProperty({
    example: '12345',
  })
  @IsString()
  readonly password!: string;

  @ApiProperty({
    example: 'Address - 123, Main Street, City, Country',
  })
  @IsOptional()
  @IsString()
  readonly address!: string;
}
