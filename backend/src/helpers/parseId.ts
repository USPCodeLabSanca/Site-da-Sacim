import { HttpError } from '../errors/httpError.js';

/** Converte um parâmetro de rota em id inteiro positivo; senão, 400. */
export const parseId = (value: unknown, name = 'id'): number => {
  const id = Number(value);

  if (!Number.isSafeInteger(id) || id < 1) {
    throw new HttpError(400, `Invalid ${name}.`);
  }

  return id;
};
