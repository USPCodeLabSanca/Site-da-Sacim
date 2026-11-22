import { NotImplementedError } from '../../errors/notImplementedError.js';
import type { CreateNewsInput, UpdateNewsInput } from './news.types.js';

/** Cria a notícia como rascunho junto com os blocos, numa transação. */
export const createNews = async (_input: CreateNewsInput): Promise<never> => {
  throw new NotImplementedError('Creating news');
};

/** Busca uma notícia com blocos e imagens (404 se não existir). */
export const getNews = async (_id: number): Promise<never> => {
  throw new NotImplementedError('Viewing news');
};

/** Altera os campos enviados; `blocks` substitui todos os blocos (404 se não existir). */
export const updateNews = async (_id: number, _input: UpdateNewsInput): Promise<never> => {
  throw new NotImplementedError('Updating news');
};

/** Apaga a notícia com seus blocos e imagens (404 se não existir). */
export const deleteNews = async (_id: number): Promise<never> => {
  throw new NotImplementedError('Deleting news');
};
