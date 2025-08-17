import { User } from '../entities/user.entity';
import { UniqueId } from '../value-objects/unique-id.vo';
import { Email } from '../value-objects/email.vo';

export interface UserRepositoryInterface {
  create(user: User): Promise<User>;
  findById(id: UniqueId): Promise<User | null>;
  findByEmail(email: Email): Promise<User | null>;
  findAll(): Promise<User[]>;
  update(user: User): Promise<User>;
  delete(id: UniqueId): Promise<void>;
  exists(id: UniqueId): Promise<boolean>;
}
