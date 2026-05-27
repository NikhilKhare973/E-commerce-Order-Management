import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, Min } from 'class-validator';

export class CreateOrderItemDto {
  @ApiProperty({
    example: 1,
  })
  @IsNumber()
  @IsNotEmpty()
  productId!: number;

  @ApiProperty({
    example: 2,
  })
  @IsNumber()
  @Min(1)
  stock_quantity!: number;

  // @ApiProperty({
  //   example: 1000,
  // })
  // @IsNumber()
  // price_at_purchase!: number;

  @ApiProperty({
    example: 'COMPLETED',
  })
  status!: 'PENDING' | 'COMPLETED' | 'CANCELLED';
}

export class CreateOrderDto {
  @ApiProperty({
    example: 1,
  })
  @IsNumber()
  @IsNotEmpty()
  userId!: number;

  // @ApiProperty({
  //   example: 1,
  // })
  // @IsNumber()
  // @IsNotEmpty()
  // productId!: number;

  // @ApiProperty({ example: 2 })
  // @IsNumber()
  // @Min(1)
  // stock_quantity!: number;

  // @ApiProperty({
  //   example: 1000,
  // })
  // total_amount!: number;

  @ApiProperty({
    example: 'PENDING',
  })
  status!: 'PENDING' | 'COMPLETED' | 'CANCELLED';

  @ApiProperty({ type: [CreateOrderItemDto] })
  items!: CreateOrderItemDto[];
}
