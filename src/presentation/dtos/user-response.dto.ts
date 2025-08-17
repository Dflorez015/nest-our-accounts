import { ApiProperty } from '@nestjs/swagger';
import { User } from '../../domain/entities/user.entity';

export class UserResponseDto {
  @ApiProperty({
    description: 'Unique identifier of the user',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'First name of the user',
    example: 'John',
  })
  firstName: string;

  @ApiProperty({
    description: 'Last name of the user',
    example: 'Doe',
  })
  lastName: string;

  @ApiProperty({
    description: 'Full name of the user',
    example: 'John Doe',
  })
  fullName: string;

  @ApiProperty({
    description: 'Email address of the user',
    example: 'john.doe@example.com',
  })
  email: string;

  @ApiProperty({
    description: 'Date when the user was created',
    example: '2024-01-15T10:30:00Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Date when the user was last updated',
    example: '2024-01-15T10:30:00Z',
  })
  updatedAt: Date;

  constructor(user: User) {
    const plainUser = user.toPlainObject();
    this.id = plainUser.id;
    this.firstName = plainUser.firstName;
    this.lastName = plainUser.lastName;
    this.fullName = plainUser.fullName;
    this.email = plainUser.email;
    this.createdAt = plainUser.createdAt;
    this.updatedAt = plainUser.updatedAt;
  }
}
