import { prisma } from '../../database/prisma.js';

/** Busca o administrador pelo e-mail (que já deve chegar em minúsculas). */
export const findAdministratorByEmail = (email: string) =>
  prisma.administrator.findUnique({ where: { email } });
