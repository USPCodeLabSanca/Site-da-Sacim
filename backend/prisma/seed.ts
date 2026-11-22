import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../src/database/prisma.js';

const credentialsSchema = z.object({
  ADMIN_NAME: z.string().trim().min(1).default('Administrador SACIM'),
  ADMIN_EMAIL: z.email(),
  ADMIN_PASSWORD: z.string().min(12),
});

const credentials = credentialsSchema.parse(process.env);

try {
  const email = credentials.ADMIN_EMAIL.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(credentials.ADMIN_PASSWORD, 12);

  await prisma.administrator.upsert({
    where: { email },
    update: { name: credentials.ADMIN_NAME, passwordHash },
    create: { name: credentials.ADMIN_NAME, email, passwordHash },
  });

  console.log(`Test administrator is ready: ${email}`);
} finally {
  await prisma.$disconnect();
}
