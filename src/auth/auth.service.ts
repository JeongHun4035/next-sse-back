import * as bcrypt from 'bcrypt';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
// import { JwtService } from '@nestjs/jwt'

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    // private readonly jwt: JwtService,
  ) {}

  async validateUser(username: string, password: string) {
    const user = await this.users.findByUsername(username);
    if (!user || !user.isActive)
      throw new UnauthorizedException('Invalid credentials');

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('Invalid credentials');

    return user;
  }

  async login(username: string, password: string) {
    const user = await this.validateUser(username, password);

    // ✅ JWT까지 하려면 아래 주석 해제
    // const accessToken = await this.jwt.signAsync({ sub: user.id, username: user.username })
    // return { user: { id: user.id, username: user.username }, accessToken }

    // ✅ 일단 성공/실패만 필요하면 이걸로 충분
    return { user: { id: user.id, username: user.username } };
  }
}
