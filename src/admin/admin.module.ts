import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { PrismaService } from '../prisma/prisma.service';

import { JwtModule } from '@nestjs/jwt';
import { ProductModule } from '../product/product.module';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: 'MY_SUPER_SECRET_KEY',
      signOptions: { expiresIn: '10h' },
    }),
    ProductModule,
  ],
  controllers: [AdminController],
  providers: [AdminService, PrismaService],
})
export class AdminModule {}
