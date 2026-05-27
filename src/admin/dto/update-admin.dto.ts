import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString } from 'class-validator';

export class UpdateAdminDto {
  @ApiProperty({
    example: 'Nikhil admin',
    // description: 'Full name of the admin',
  })
  @IsString()
  readonly name!: string;

  @ApiProperty({
    example: 'Nikhil@admin.com',
  })
  @IsEmail()
  readonly email!: string;

  @ApiProperty({
    example: '123456',
  })
  @IsString()
  readonly password!: string;

  @ApiProperty({
    example: 'Address - 123, Main Street, City, Country',
  })
  @IsString()
  @IsOptional()
  readonly address!: string;
}
