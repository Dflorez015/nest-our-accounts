import { UniqueId } from '../value-objects/unique-id.vo';
import { Email } from '../value-objects/email.vo';
import { UserName } from '../value-objects/user-name.vo';

export interface UserProps {
  id?: UniqueId;
  firstName: UserName;
  lastName: UserName;
  email: Email;
  createdAt?: Date;
  updatedAt?: Date;
}

export class User {
  private readonly _id: UniqueId;
  private _firstName: UserName;
  private _lastName: UserName;
  private _email: Email;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  constructor(props: UserProps) {
    this._id = props.id || new UniqueId();
    this._firstName = props.firstName;
    this._lastName = props.lastName;
    this._email = props.email;
    this._createdAt = props.createdAt || new Date();
    this._updatedAt = props.updatedAt || new Date();
  }

  get id(): UniqueId {
    return this._id;
  }

  get firstName(): UserName {
    return this._firstName;
  }

  get lastName(): UserName {
    return this._lastName;
  }

  get email(): Email {
    return this._email;
  }

  get fullName(): string {
    return `${this._firstName.value} ${this._lastName.value}`;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  updateFirstName(firstName: UserName): void {
    this._firstName = firstName;
    this.touch();
  }

  updateLastName(lastName: UserName): void {
    this._lastName = lastName;
    this.touch();
  }

  updateEmail(email: Email): void {
    this._email = email;
    this.touch();
  }

  private touch(): void {
    this._updatedAt = new Date();
  }

  equals(other: User): boolean {
    return this._id.equals(other._id);
  }

  toPlainObject() {
    return {
      id: this._id.value,
      firstName: this._firstName.value,
      lastName: this._lastName.value,
      email: this._email.value,
      fullName: this.fullName,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
    };
  }
}
