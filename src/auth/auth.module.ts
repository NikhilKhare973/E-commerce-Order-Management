import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { ProductModule } from '../product/product.module';

import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.register({
      global: true, // Make the JwtModule available globally
      secret: 'MY_SUPER_SECRET_KEY', //
      signOptions: { expiresIn: '3h' }, // Token expiration time 3h
    }),
    ProductModule,
  ],

  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
