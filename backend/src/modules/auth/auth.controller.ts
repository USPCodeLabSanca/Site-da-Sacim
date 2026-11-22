import type { RequestHandler } from 'express';
import { z } from 'zod';
import { authenticateAdministrator } from './auth.service.js';

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

/** POST /api/auth/login — devolve o token de acesso do administrador. */
export const login: RequestHandler = async (req, res) => {
  const { email, password } = loginSchema.parse(req.body);
  return res.json(await authenticateAdministrator(email, password));
};
