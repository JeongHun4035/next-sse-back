import * as bcrypt from 'bcrypt';
import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity) private readonly repo: Repository<UserEntity>,
  ) {}

  async findByUsername(username: string) {
    return this.repo.findOne({ where: { username } });
  }

  async createUser(username: string, password: string) {
    const exists = await this.findByUsername(username);
    if (exists) throw new ConflictException('Username already exists');

    const passwordHash = await bcrypt.hash(password, 12);
    const user = this.repo.create({ username, passwordHash });
    await this.repo.save(user);

    return { id: user.id, username: user.username };
  }
}
