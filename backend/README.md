# 💛🪳 SACIM API

Backend do site da SACIM: produtos, notícias, institucional (gestões e membros) e contatos.

Node.js 22, Express 5, TypeScript, Prisma 6 e PostgreSQL.

## 🚧 Status

Esta é a estrutura inicial. O login do administrador já funciona. Os outros módulos têm as rotas prontas, mas ainda sem lógica: elas respondem `501 Not Implemented`. O que cada função deve fazer está num comentário curto acima dela, no `*.service.ts`.

## 🚀 Como rodar

```bash
npm install            # instala as dependências e gera o Prisma Client
cp .env.example .env   # depois preencha os valores
npm run db:migrate     # cria as tabelas
npm run db:seed        # cria o administrador do .env
npm run dev            # sobe a API em http://localhost:3000
```

## 🧭 Rotas

| Módulo | Prefixo |
|---|---|
| Produtos | `/api/products` |
| Notícias | `/api/news` |
| Gestões | `/api/managements` |
| Contatos | `/api/contact` |

Todos os módulos têm as mesmas quatro rotas:

| Método | Caminho | Acesso | O que faz |
|---|---|---|---|
| `POST` | `/` | admin | cria |
| `GET` | `/:id` | público | busca um |
| `PATCH` | `/:id` | admin | edita os campos enviados |
| `DELETE` | `/:id` | admin | apaga |

O login fica em `POST /api/auth/login`.

## ⚙️ Variáveis de ambiente

As configurações ficam no `.env`, que não vai para o Git. O `.env.example` é o modelo para copiar.

| Variável | Para quê |
|---|---|
| `DATABASE_URL` | Conexão com o PostgreSQL |
| `JWT_SECRET` | Chave que assina os tokens de login (mínimo de 32 caracteres) |
| `PORT` | Porta da API (padrão `3000`) |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Administrador criado pelo seed (senha com no mínimo 12 caracteres) |

Como funciona:

- O `dotenv` carrega o `.env` quando a API sobe.
- O `src/config/env.ts` valida `DATABASE_URL`, `JWT_SECRET` e `PORT`. Se faltar alguma ou estiver errada, a API não sobe e mostra qual é.
- O Prisma lê o `DATABASE_URL` direto do `.env`.
- As variáveis `ADMIN_*` só são usadas pelo `npm run db:seed`.

Para gerar um `JWT_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64'))"
```

Trocar o `JWT_SECRET` invalida os tokens já emitidos.

## 🔐 Autenticação

Só o administrador faz login. As rotas `GET` são públicas, e `POST`, `PATCH` e `DELETE` exigem o token.

1. O administrador é criado pelo `npm run db:seed`, com os dados `ADMIN_*` do `.env`. Não existe rota de cadastro. A senha é salva só como hash (bcrypt).
2. O front faz login enviando e-mail e senha:

   ```http
   POST /api/auth/login
   Content-Type: application/json

   { "email": "admin@sacim.com.br", "password": "********" }
   ```

3. Se estiver certo, a API devolve um token JWT válido por 8 horas:

   ```json
   {
     "accessToken": "eyJhbGciOi...",
     "tokenType": "Bearer",
     "expiresIn": "8h",
     "administrator": { "id": 1, "name": "SACIM Administrator", "email": "admin@sacim.com.br" }
   }
   ```

   Se o e-mail ou a senha estiverem errados, a API responde `401`.

4. Nas rotas de admin, o front envia o token no cabeçalho:

   ```http
   Authorization: Bearer eyJhbGciOi...
   ```

5. O middleware `requireAdmin` confere o token. Sem token, ou com token inválido ou expirado, a resposta é `401`.

Não há logout no servidor: o front descarta o token, e ele expira sozinho.

## 📁 Estrutura

```text
prisma/        schema do banco, migrations e seed
src/
  app.ts       configura o Express e registra os módulos
  server.ts    sobe o servidor
  config/      validação do .env
  middlewares/ requireAdmin e tratamento de erros
  modules/     um módulo por pasta: routes, controller, service e types
```