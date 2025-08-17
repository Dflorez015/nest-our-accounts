import { Injectable } from '@nestjs/common';
import { GetUserQuery, GetUserPort } from '../ports/get-user.port';
import { type UserRepositoryInterface } from '../../domain/repositories/user.repository.interface';
import { User } from '../../domain/entities/user.entity';
import { UniqueId } from '../../domain/value-objects/unique-id.vo';

@Injectable()
export class GetUserUseCase implements GetUserPort {
  constructor(private readonly userRepository: UserRepositoryInterface) {}

  async execute(query: GetUserQuery): Promise<User | null> {
    const { id } = query;
    
    const userIdVO = new UniqueId(id);
    return await this.userRepository.findById(userIdVO);
  }
}
