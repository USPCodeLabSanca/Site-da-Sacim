export class NotImplementedError extends Error {
  /** Identifica uma operação que ainda não foi implementada. */
  constructor(operation: string) {
    super(`${operation} has not been implemented yet.`);
    this.name = 'NotImplementedError';
  }
}
