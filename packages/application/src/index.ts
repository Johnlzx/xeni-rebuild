export interface CommandResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}
