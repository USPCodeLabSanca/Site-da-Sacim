import type { ErrorRequestHandler } from 'express';
import { Prisma } from '@prisma/client';
import { ZodError } from 'zod';
import { HttpError } from '../errors/httpError.js';
import { NotImplementedError } from '../errors/notImplementedError.js';

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof NotImplementedError) {
    return res.status(501).json({ error: error.message });
  }

  if (error instanceof HttpError) {
    return res.status(error.statusCode).json({ error: error.message });
  }

  if (error instanceof ZodError) {
    return res.status(400).json({
      error: 'Invalid input.',
      details: error.issues.map(({ path, message }) => ({
        field: path.join('.'),
        message,
      })),
    });
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'A record with these values already exists.' });
    }
    if (error.code === 'P2003' || error.code === 'P2014') {
      return res.status(409).json({ error: 'The record is related to other data.' });
    }
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Record not found.' });
    }
  }

  console.error(error);
  return res.status(500).json({ error: 'Internal server error.' });
};
