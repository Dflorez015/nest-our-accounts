import { User } from '../../domain/entities/user.entity';

export interface GetUserQuery {
  id: string;
}

export interface GetUserPort {
  execute(query: GetUserQuery): Promise<User | null>;
}
