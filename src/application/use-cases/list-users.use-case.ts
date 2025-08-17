import { Injectable } from '@nestjs/common';
import { ListUsersPort } from '../ports/list-users.port';
import type { UserRepositoryInterface } from '../../domain/repositories/user.repository.interface';
import { User } from '../../domain/entities/user.entity';

@Injectable()
export class ListUsersUseCase implements ListUsersPort {
  constructor(private readonly userRepository: UserRepositoryInterface) {}

  async execute(): Promise<User[]> {
    return await this.userRepository.findAll();
  }
}
