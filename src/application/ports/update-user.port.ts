import { User } from '../../domain/entities/user.entity';

export interface UpdateUserCommand {
  id: string;
  firstName?: string;
  lastName?: string;
  email?: string;
}

export interface UpdateUserPort {
  execute(command: UpdateUserCommand): Promise<User>;
}
