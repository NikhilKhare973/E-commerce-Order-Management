import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAdminDto } from './dto/create-adminDto';
import { UpdateAdminDto } from './dto/update-admin.dto';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getAllAdmins() {
    try {
      return await this.prisma.admin.findMany();
    } catch (error) {
      throw new NotFoundException(`No admins found`);
    }
  }

  async getAdmins() {
    const admins = await this.prisma.admin.findMany();
    if (!admins || admins.length === 0) {
      throw new NotFoundException(`No admins found`);
    }
    return admins;
  }

  async findOne(id: number) {
    const admin = await this.prisma.admin.findUnique({ where: { id } });
    if (!admin) {
      throw new NotFoundException(`Admin with id ${id} not found`);
    }
    return admin;
  }

  async createAdmin(createAdminDto: CreateAdminDto) {
    return await this.prisma.admin.create({ data: createAdminDto });
  }

  async update(id: number, updateAdminData: UpdateAdminDto) {
    return await this.prisma.admin.update({
      where: { id: id },
      data: updateAdminData,
    });
  }

  async remove(id: number) {
    const admin = await this.prisma.admin.delete({ where: { id: id } });
    if (!admin) {
      throw new NotFoundException(`Admin with id ${id} not found`);
    }

    return admin;
  }
}

// basic route // get one admin by id
// findOne(id: number) {
//     return this.prisma.admin.findUnique({ where: { +id } });
//   } -- give me very short and simple way to how to scale the application in future when we have more features to add and handle many users and more data to manage. give step and point wise answer.
