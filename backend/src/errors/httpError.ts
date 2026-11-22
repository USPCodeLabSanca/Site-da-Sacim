export class HttpError extends Error {
  /** Cria um erro esperado com o status HTTP que será enviado ao cliente. */
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = 'HttpError';
  }
}
