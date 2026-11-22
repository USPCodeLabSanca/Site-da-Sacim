import type { RequestHandler } from 'express';
import jwt, { type JwtPayload } from 'jsonwebtoken';
import { env } from '../config/env.js';
import { HttpError } from '../errors/httpError.js';
import { AUTH_TOKEN_ISSUER } from '../constants/auth.js';

/** Valida o token do administrador e associa sua identidade à requisição. */
export const requireAdmin: RequestHandler = (req, _res, next) => {
  const authorization = req.header('authorization');
  const [scheme, token] = authorization?.split(' ') ?? [];

  if (scheme !== 'Bearer' || !token) {
    return next(new HttpError(401, 'Administrator authentication is required.'));
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET, { issuer: AUTH_TOKEN_ISSUER });
    const administratorId =
      typeof payload === 'string'
        ? Number.NaN
        : Number((payload as JwtPayload).sub);

    if (!Number.isSafeInteger(administratorId) || administratorId < 1) {
      return next(new HttpError(401, 'Invalid token.'));
    }

    req.administratorId = administratorId;
    return next();
  } catch {
    return next(new HttpError(401, 'Token is invalid or expired.'));
  }
};
