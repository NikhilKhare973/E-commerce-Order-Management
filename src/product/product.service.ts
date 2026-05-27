import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async getAllProducts() {
    try {
      return await this.prisma.product.findMany();
    } catch (error) {
      throw new NotFoundException(`No products found`);
    }
  }

  async findOne(id: number) {
    try {
      return this.prisma.product.findUnique({ where: { id } });
    } catch (error) {
      throw new NotFoundException(`product with ID ${id} not found`);
    }
  }

  async createProduct(createProductData: CreateProductDto) {
    try {
      return this.prisma.product.create({ data: createProductData });
    } catch (error) {
      throw new NotFoundException(`failed to create product`);
    }
  }

  async update(id: number, updateProductData: UpdateProductDto) {
    try {
      return this.prisma.product.update({
        where: {
          id: id,
        },
        data: updateProductData,
      });
    } catch (error) {
      throw new NotFoundException(`product with ID ${id} not found`);
    }
  }

  async remove(id: number) {
    try {
      return this.prisma.product.delete({ where: { id: id } });
    } catch (error) {
      throw new NotFoundException(`product with ID ${id} not found`);
    }
  }
}
