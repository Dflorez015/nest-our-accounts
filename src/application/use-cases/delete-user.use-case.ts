import { Injectable } from '@nestjs/common';
import { DeleteUserCommand, DeleteUserPort } from '../ports/delete-user.port';
import { type UserRepositoryInterface } from '../../domain/repositories/user.repository.interface';
import { UniqueId } from '../../domain/value-objects/unique-id.vo';

@Injectable()
export class DeleteUserUseCase implements DeleteUserPort {
  constructor(private readonly userRepository: UserRepositoryInterface) {}

  async execute(command: DeleteUserCommand): Promise<void> {
    const { id } = command;

    const userIdVO = new UniqueId(id);
    
    // Verificar si el usuario existe
    const existingUser = await this.userRepository.findById(userIdVO);
    if (!existingUser) {
      throw new Error('User not found');
    }

    // Eliminar usuario
    await this.userRepository.delete(userIdVO);
  }
}
