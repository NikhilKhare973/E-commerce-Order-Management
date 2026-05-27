import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNumber, IsString, MinLength } from 'class-validator';

export class CreateProductDto {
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
  stock_quantity!: number;
}
