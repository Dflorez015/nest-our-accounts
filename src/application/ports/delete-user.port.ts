export interface DeleteUserCommand {
  id: string;
}

export interface DeleteUserPort {
  execute(command: DeleteUserCommand): Promise<void>;
}
