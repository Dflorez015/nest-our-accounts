import { User } from '../../domain/entities/user.entity';

export interface CreateUserCommand {
  firstName: string;
  lastName: string;
  email: string;
}

export interface CreateUserPort {
  execute(command: CreateUserCommand): Promise<User>;
}
