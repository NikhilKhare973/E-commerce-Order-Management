import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Delete,
  Patch,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateAdminDto } from './dto/create-adminDto';
import { AdminService } from './admin.service';
import { UpdateAdminDto } from './dto/update-admin.dto';

import { ParseIntPipe } from '@nestjs/common';

@ApiTags('Admin')
@Controller('admin')
export class AdminController {
  constructor(private readonly AdminService: AdminService) {}

  @Post()
  createAdmin(@Body() createAdminDto: CreateAdminDto) {
    return this.AdminService.createAdmin(createAdminDto);
  }

  @Get()
  getAllAdmins() {
    return this.AdminService.getAllAdmins();
  }

  @Get(':id')
  getAdminById(@Param('id', ParseIntPipe) id: number) {
    return this.AdminService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateAdminData: UpdateAdminDto,
  ) {
    return this.AdminService.update(id, updateAdminData);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.AdminService.remove(id);
  }
}

// @Get(':id')
// getUserById(@Param('id', ParseIntPipe) id: number) {
//   return this.usersService.findOne(id);
// }
