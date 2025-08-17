import { User } from '../../domain/entities/user.entity';

export interface ListUsersPort {
  execute(): Promise<User[]>;
}
