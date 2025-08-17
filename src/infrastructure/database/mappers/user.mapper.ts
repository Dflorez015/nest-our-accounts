import { User } from '../../../domain/entities/user.entity';
import { UserEntity } from '../entities/user.entity';
import { UniqueId } from '../../../domain/value-objects/unique-id.vo';
import { Email } from '../../../domain/value-objects/email.vo';
import { UserName } from '../../../domain/value-objects/user-name.vo';

export class UserMapper {
  static toDomain(entity: UserEntity): User {
    return new User({
      id: new UniqueId(entity.id),
      firstName: new UserName(entity.firstName),
      lastName: new UserName(entity.lastName),
      email: new Email(entity.email),
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }

  static toPersistence(user: User): UserEntity {
    const entity = new UserEntity();
    entity.id = user.id.value;
    entity.firstName = user.firstName.value;
    entity.lastName = user.lastName.value;
    entity.email = user.email.value;
    entity.createdAt = user.createdAt;
    entity.updatedAt = user.updatedAt;
    return entity;
  }
}
