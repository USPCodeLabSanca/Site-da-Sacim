import type { RequestHandler } from 'express';

/** Encaminha erros de rotas assíncronas para o middleware central de erros. */
export const asyncHandler = (handler: RequestHandler): RequestHandler =>
  (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
