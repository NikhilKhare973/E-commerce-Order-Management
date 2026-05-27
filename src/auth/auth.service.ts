import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LogauthDto } from './dto/logic-auth.dto';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(loginDto: LogauthDto) {
    // 1. Validate user (e.g., check database)
    // 2. If valid, generate token:
    const payload = { email: loginDto.email, role: 'admin' };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
