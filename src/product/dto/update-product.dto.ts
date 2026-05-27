import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNumber, IsString, MinLength } from 'class-validator';

export class UpdateProductDto {
  @ApiProperty({
    example: 'IPhone 18 Pro Max',
    // description: 'Full name of the user',
  })
  @IsString()
  readonly name!: string;

  @ApiProperty({
    example: '500',
  })
  @IsNumber()
  readonly price!: number;

  @ApiProperty({
    example: '10',
  })
  @IsNumber()
  readonly stock_quantity!: number;
}
