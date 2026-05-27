import { ApiProperty } from '@nestjs/swagger';

export class LogauthDto {
  @ApiProperty({
    example: 'nikhil@Admin.com',
    description: 'The registered email',
  })
  email!: string;

  @ApiProperty({
    example: '12345',
    description: 'The password',
  })
  password!: string;
}
