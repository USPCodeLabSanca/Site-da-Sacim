import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AUTH_TOKEN_ISSUER, AUTH_TOKEN_TTL } from '../../constants/auth.js';
import { env } from '../../config/env.js';
import { HttpError } from '../../errors/httpError.js';
import { findAdministratorByEmail } from './auth.repository.js';

/** Confere as credenciais do administrador e gera um token de acesso temporário. */
export const authenticateAdministrator = async (email: string, password: string) => {
  const administrator = await findAdministratorByEmail(email.trim().toLowerCase());

  if (
    !administrator ||
    !(await bcrypt.compare(password, administrator.passwordHash))
  ) {
    throw new HttpError(401, 'Invalid email or password.');
  }

  const accessToken = jwt.sign(
    { sub: String(administrator.id) },
    env.JWT_SECRET,
    { expiresIn: AUTH_TOKEN_TTL, issuer: AUTH_TOKEN_ISSUER },
  );

  return {
    accessToken,
    tokenType: 'Bearer',
    expiresIn: AUTH_TOKEN_TTL,
    administrator: {
      id: administrator.id,
      name: administrator.name,
      email: administrator.email,
    },
  };
};
