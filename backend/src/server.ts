import express, { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

// Rota para testar se a API consegue buscar dados do banco
app.get('/administradores', async (req: Request, res: Response) => {
  try {
    const admins = await prisma.administrador.findMany();
    return res.json(admins);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao conectar com o banco' });
  }
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});