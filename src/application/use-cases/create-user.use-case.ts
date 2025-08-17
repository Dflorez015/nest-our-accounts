import { Injectable } from '@nestjs/common';
import { CreateUserCommand, CreateUserPort } from '../ports/create-user.port';
import type { UserRepositoryInterface } from '../../domain/repositories/user.repository.interface';
import { User } from '../../domain/entities/user.entity';
import { Email } from '../../domain/value-objects/email.vo';
import { UserName } from '../../domain/value-objects/user-name.vo';

@Injectable()
export class CreateUserUseCase implements CreateUserPort {
  constructor(private readonly userRepository: UserRepositoryInterface) {}

  async execute(command: CreateUserCommand): Promise<User> {
    const { firstName, lastName, email } = command;

    // Crear value objects
    const emailVO = new Email(email);
    const firstNameVO = new UserName(firstName);
    const lastNameVO = new UserName(lastName);

    // Verificar si el email ya existe
    const existingUser = await this.userRepository.findByEmail(emailVO);
    if (existingUser) {
      throw new Error('Email already exists');
    }

    // Crear nueva entidad User
    const user = new User({
      firstName: firstNameVO,
      lastName: lastNameVO,
      email: emailVO,
    });

    // Guardar en el repositorio
    return await this.userRepository.create(user);
  }
}
