import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserRepositoryInterface } from '../../domain/repositories/user.repository.interface';
import { User } from '../../domain/entities/user.entity';
import { UniqueId } from '../../domain/value-objects/unique-id.vo';
import { Email } from '../../domain/value-objects/email.vo';
import { UserEntity } from '../database/entities/user.entity';
import { UserMapper } from '../database/mappers/user.mapper';

@Injectable()
export class UserRepository implements UserRepositoryInterface {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async create(user: User): Promise<User> {
    const userEntity = UserMapper.toPersistence(user);
    const savedEntity = await this.userRepository.save(userEntity);
    return UserMapper.toDomain(savedEntity);
  }

  async findById(id: UniqueId): Promise<User | null> {
    const userEntity = await this.userRepository.findOne({
      where: { id: id.value },
    });
    
    if (!userEntity) {
      return null;
    }
    
    return UserMapper.toDomain(userEntity);
  }

  async findByEmail(email: Email): Promise<User | null> {
    const userEntity = await this.userRepository.findOne({
      where: { email: email.value },
    });
    
    if (!userEntity) {
      return null;
    }
    
    return UserMapper.toDomain(userEntity);
  }

  async findAll(): Promise<User[]> {
    const userEntities = await this.userRepository.find({
      order: { createdAt: 'DESC' },
    });
    
    return userEntities.map(UserMapper.toDomain);
  }

  async update(user: User): Promise<User> {
    const userEntity = UserMapper.toPersistence(user);
    await this.userRepository.save(userEntity);
    return user;
  }

  async delete(id: UniqueId): Promise<void> {
    await this.userRepository.delete({ id: id.value });
  }

  async exists(id: UniqueId): Promise<boolean> {
    const count = await this.userRepository.count({
      where: { id: id.value },
    });
    return count > 0;
  }
}
