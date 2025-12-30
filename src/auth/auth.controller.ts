import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly users: UsersService,
  ) {}

  // 초기 테스트용 회원가입 (운영에선 관리자/초대 방식 추천)
  @Post('signup')
  signup(@Body() body: { id: string; password: string }) {
    return this.users.createUser(body.id, body.password);
  }

  @Post('login')
  login(@Body() body: { id: string; password: string }) {
    return this.auth.login(body.id, body.password);
  }
}
