import { Injectable } from '@nestjs/common';
import { UpdateUserCommand, UpdateUserPort } from '../ports/update-user.port';
import type { UserRepositoryInterface } from '../../domain/repositories/user.repository.interface';
import { User } from '../../domain/entities/user.entity';
import { UniqueId } from '../../domain/value-objects/unique-id.vo';
import { Email } from '../../domain/value-objects/email.vo';
import { UserName } from '../../domain/value-objects/user-name.vo';

@Injectable()
export class UpdateUserUseCase implements UpdateUserPort {
  constructor(private readonly userRepository: UserRepositoryInterface) {}

  async execute(command: UpdateUserCommand): Promise<User> {
    const { id, firstName, lastName, email } = command;

    const userIdVO = new UniqueId(id);
    
    // Verificar si el usuario existe
    const existingUser = await this.userRepository.findById(userIdVO);
    if (!existingUser) {
      throw new Error('User not found');
    }

    // Si se proporciona un nuevo email, verificar que no esté en uso
    if (email) {
      const emailVO = new Email(email);
      if (!existingUser.email.equals(emailVO)) {
        const userWithEmail = await this.userRepository.findByEmail(emailVO);
        if (userWithEmail && !userWithEmail.id.equals(userIdVO)) {
          throw new Error('Email already exists');
        }
        existingUser.updateEmail(emailVO);
      }
    }

    // Actualizar campos si se proporcionan
    if (firstName) {
      existingUser.updateFirstName(new UserName(firstName));
    }

    if (lastName) {
      existingUser.updateLastName(new UserName(lastName));
    }

    // Guardar cambios
    return await this.userRepository.update(existingUser);
  }
}
