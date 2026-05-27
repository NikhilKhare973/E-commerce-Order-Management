import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto, CreateOrderItemDto } from './dto/create-order.dto';

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) {}

  async getAllOrders() {
    try {
      return await this.prisma.order.findMany({
        include: {
          user: true,
          orderItems: true,
        },
      });
    } catch (error) {
      throw new NotFoundException(`No orders found`);
    }
  }

  async createOrder(createOrderData: CreateOrderDto) {
    return this.prisma.$transaction(async (prisma) => {
      let totalAmount = 0;

      const orderItemsData: {
        productId: number;
        quantity: number;
        price_at_purchase: number;
      }[] = [];

      for (const item of createOrderData.items) {
        const product = await prisma.product.findUnique({
          where: { id: item.productId },
        });

        // const neworder = await prisma.order.create({
        //   data: createOrderData.productId,
        // });

        if (!product) {
          throw new NotFoundException(`Product not found #${item.productId}`);
        }

        // total = price X Quantity
        totalAmount += product.price * item.stock_quantity;

        await prisma.product.update({
          where: { id: item.productId },
          data: {
            stock_quantity: { decrement: item.stock_quantity },
          },
        });

        orderItemsData.push({
          productId: item.productId,
          quantity: item.stock_quantity,
          price_at_purchase: product.price,
        });
      }

      return prisma.order.create({
        data: {
          userId: createOrderData.userId,
          // productId: createOrderData.productId,
          // stock_quantity: createOrderData.stock_quantity,
          total_amount: totalAmount,
          status: createOrderData.status,

          // --->>>  yaha sa nested write, jo orderItems table me data insert karega, jab order create hoga (nested Write for OrderItems)
          orderItems: {
            create: orderItemsData,
          },
        },
        include: {
          orderItems: true,
        },
      });
    });
  }

  async findOrderById(id: number) {
    try {
      return this.prisma.order.findUnique({
        where: { id },
        include: {
          user: true,
          orderItems: true,
        },
      });
    } catch (error) {
      throw new NotFoundException(`Order not found #${id}`);
    }
  }

  async updateOrder(id: number, updateData: CreateOrderDto) {
    try {
      return await this.prisma.order.update({
        where: { id },
        data: updateData,
      });
    } catch (error) {
      throw new NotFoundException(`Order not found #${id}`);
    }
  }

  async deleteOrder(id: number) {
    try {
      return await this.prisma.order.delete({
        where: { id },
      });
    } catch (error) {
      throw new NotFoundException(`Order not found #${id}`);
    }
  }
}

// $transaction - ensure both actions happen together & warp it

//  Create Order
//  Update Product and Stock Quantity
// orderItems
// nested write
// update DTOs and schema
// total amount calculation
//loop for multiple items in orderitems

// {
//   "userId": 1,
//   "status": "PENDING",
//   "items": [
//     {
//       "productId": 1,
//       "stock_quantity": 2,
//       "status": "COMPLETED"
//     },
//     {
//       "productId": 2,
//       "stock_quantity": 1,
//       "status": "CANCELLED"
//     }
//   ]
// }
