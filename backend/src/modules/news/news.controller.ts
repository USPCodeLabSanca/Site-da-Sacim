import type { RequestHandler } from 'express';
import { parseId } from '../../helpers/parseId.js';
import * as newsService from './news.service.js';
import type { CreateNewsInput, UpdateNewsInput } from './news.types.js';

/** POST /api/news — responde 201 com a notícia criada. */
export const createNews: RequestHandler = async (req, res) =>
  res.status(201).json(await newsService.createNews(req.body as CreateNewsInput));

/** GET /api/news/:id */
export const getNews: RequestHandler = async (req, res) =>
  res.json(await newsService.getNews(parseId(req.params.id)));

/** PATCH /api/news/:id */
export const updateNews: RequestHandler = async (req, res) =>
  res.json(
    await newsService.updateNews(parseId(req.params.id), req.body as UpdateNewsInput),
  );

/** DELETE /api/news/:id — responde 204. */
export const deleteNews: RequestHandler = async (req, res) => {
  await newsService.deleteNews(parseId(req.params.id));
  return res.status(204).send();
};
