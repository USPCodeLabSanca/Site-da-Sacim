CREATE TYPE "ContactChannelType" AS ENUM (
    'EMAIL',
    'WHATSAPP',
    'INSTAGRAM',
    'FACEBOOK',
    'WEBSITE',
    'OTHER'
);

CREATE UNIQUE INDEX "Administrador_email_key" ON "Administrador"("email");

ALTER TABLE "InstitucionalTexto"
ADD COLUMN "chave" TEXT;

CREATE UNIQUE INDEX "InstitucionalTexto_chave_key" ON "InstitucionalTexto"("chave");

CREATE TABLE "ContatoMensagem" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "assunto" TEXT,
    "mensagem" TEXT NOT NULL,
    "dataCriacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ContatoMensagem_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "Membro"
ADD COLUMN "anoIngresso" INTEGER;

ALTER TABLE "Participacao"
ADD COLUMN "prioridadeCargo" SMALLINT NOT NULL DEFAULT 3;

ALTER TABLE "Participacao"
ALTER COLUMN "cargo" SET DEFAULT 'Member';

CREATE INDEX "Participacao_gestaoId_prioridadeCargo_idx"
ON "Participacao"("gestaoId", "prioridadeCargo");

ALTER TABLE "Participacao"
ADD CONSTRAINT "Participacao_prioridadeCargo_check"
CHECK ("prioridadeCargo" IN (1, 2, 3));

CREATE TABLE "ContactChannel" (
    "id" SERIAL NOT NULL,
    "type" "ContactChannelType" NOT NULL,
    "label" TEXT,
    "value" TEXT NOT NULL,
    "url" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ContactChannel_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "ContactChannel_isActive_sortOrder_idx"
ON "ContactChannel"("isActive", "sortOrder");
