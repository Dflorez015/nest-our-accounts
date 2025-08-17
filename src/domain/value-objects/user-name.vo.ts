export class UserName {
  private readonly _value: string;

  constructor(value: string) {
    this._value = value.trim();
    this.validate();
  }

  private validate(): void {
    if (!this._value || this._value.length === 0) {
      throw new Error('Name cannot be empty');
    }
    if (this._value.length < 2) {
      throw new Error('Name must be at least 2 characters long');
    }
    if (this._value.length > 100) {
      throw new Error('Name is too long');
    }
    const nameRegex = /^[a-zA-ZÀ-ÿ\u00f1\u00d1\s]+$/;
    if (!nameRegex.test(this._value)) {
      throw new Error('Name contains invalid characters');
    }
  }

  get value(): string {
    return this._value;
  }

  equals(other: UserName): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
