-- =============================================================================
-- Estrutura inicial dos módulos
-- -----------------------------------------------------------------------------
-- Ajusta o banco para conter só o que o site usa hoje:
--   * Loja: produto com categoria, imagem, tamanhos, cores e link de compra.
--   * Notícias: categoria, blocos com subtítulo e status sem "EXCLUÍDA".
--   * Institucional: cargos como enum (Presidente, Vice-Presidente, Auxiliar,
--     Membro) e foto do membro.
--   * Contatos: canais de Instagram e Email cadastrados pelo administrador.
-- Remove as tabelas de compras, textos institucionais, história e mensagens
-- de contato, que não são usadas nesta etapa.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Tabelas que deixam de existir
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS "ItemCompra";
DROP TABLE IF EXISTS "Compra";
DROP TABLE IF EXISTS "VariacaoProduto";
DROP TABLE IF EXISTS "ImagemProduto";
DROP TABLE IF EXISTS "InstitucionalTexto";
DROP TABLE IF EXISTS "ItemHistoria";
DROP TABLE IF EXISTS "ContatoMensagem";
DROP TABLE IF EXISTS "ContactChannel";

DROP TYPE IF EXISTS "StatusCompra";
DROP TYPE IF EXISTS "StatusRetirada";
DROP TYPE IF EXISTS "ContactChannelType";

-- -----------------------------------------------------------------------------
-- Produto
-- -----------------------------------------------------------------------------
CREATE TYPE "TamanhoProduto" AS ENUM ('P', 'M', 'G', 'GG');

ALTER TABLE "Produto" DROP CONSTRAINT IF EXISTS "Produto_adminId_fkey";
ALTER TABLE "Produto" DROP COLUMN "adminId";

ALTER TABLE "Produto"
    ADD COLUMN "categoria" TEXT NOT NULL,
    ADD COLUMN "imagemUrl" TEXT NOT NULL,
    ADD COLUMN "tamanhos" "TamanhoProduto"[] DEFAULT ARRAY[]::"TamanhoProduto"[],
    ADD COLUMN "cores" TEXT[] DEFAULT ARRAY[]::TEXT[],
    ADD COLUMN "linkCompra" TEXT,
    ADD COLUMN "dataCriacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ADD COLUMN "ultimaAtualizacao" TIMESTAMP(3) NOT NULL,
    ALTER COLUMN "preco" SET DATA TYPE DECIMAL(10,2);

-- -----------------------------------------------------------------------------
-- Notícia
-- -----------------------------------------------------------------------------
-- Notícias "excluídas" passam a ser apagadas de verdade (os blocos e imagens
-- caem junto por causa do ON DELETE CASCADE).
DELETE FROM "Noticia" WHERE "status" = 'EXCLUÍDA';

CREATE TYPE "StatusNoticia_new" AS ENUM ('RASCUNHO', 'PUBLICADA');
ALTER TABLE "Noticia" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Noticia"
    ALTER COLUMN "status" TYPE "StatusNoticia_new"
    USING ("status"::text::"StatusNoticia_new");
ALTER TYPE "StatusNoticia" RENAME TO "StatusNoticia_old";
ALTER TYPE "StatusNoticia_new" RENAME TO "StatusNoticia";
DROP TYPE "StatusNoticia_old";
ALTER TABLE "Noticia" ALTER COLUMN "status" SET DEFAULT 'RASCUNHO';

ALTER TABLE "Noticia"
    ADD COLUMN "categoria" TEXT NOT NULL,
    ALTER COLUMN "dataPublicacao" DROP NOT NULL,
    ALTER COLUMN "dataCriacao" SET DEFAULT CURRENT_TIMESTAMP;

CREATE INDEX "Noticia_status_dataPublicacao_idx" ON "Noticia"("status", "dataPublicacao");

-- Bloco de notícia ganha subtítulo opcional.
ALTER TABLE "BlocoNoticia" ADD COLUMN "subtitulo" TEXT;

CREATE INDEX "BlocoNoticia_noticiaId_ordem_idx" ON "BlocoNoticia"("noticiaId", "ordem");

-- -----------------------------------------------------------------------------
-- Institucional: gestão, membro e participação
-- -----------------------------------------------------------------------------
ALTER TABLE "Gestao" ALTER COLUMN "atual" SET DEFAULT false;
CREATE UNIQUE INDEX "Gestao_ano_key" ON "Gestao"("ano");

ALTER TABLE "Membro" ADD COLUMN "fotoUrl" TEXT;

-- O cargo deixa de ser texto livre + prioridade numérica e vira um enum.
-- A ordem dos valores é a ordem de exibição (Presidente primeiro).
CREATE TYPE "Cargo" AS ENUM ('PRESIDENTE', 'VICE_PRESIDENTE', 'AUXILIAR', 'MEMBRO');

ALTER TABLE "Participacao" DROP CONSTRAINT IF EXISTS "Participacao_prioridadeCargo_check";
DROP INDEX IF EXISTS "Participacao_gestaoId_prioridadeCargo_idx";
ALTER TABLE "Participacao" DROP COLUMN "prioridadeCargo";

ALTER TABLE "Participacao" ALTER COLUMN "cargo" DROP DEFAULT;
ALTER TABLE "Participacao"
    ALTER COLUMN "cargo" TYPE "Cargo"
    USING (
        CASE
            WHEN lower("cargo") IN ('presidente', 'president') THEN 'PRESIDENTE'
            WHEN lower("cargo") IN ('vice-presidente', 'vice presidente', 'vice_presidente', 'vice-president', 'vice president', 'vice_president') THEN 'VICE_PRESIDENTE'
            WHEN lower("cargo") IN ('auxiliar', 'auxiliary') THEN 'AUXILIAR'
            ELSE 'MEMBRO'
        END
    )::"Cargo";
ALTER TABLE "Participacao" ALTER COLUMN "cargo" SET DEFAULT 'MEMBRO';

-- Ao apagar uma gestão ou um membro, as participações ligadas a ele somem junto.
ALTER TABLE "Participacao" DROP CONSTRAINT "Participacao_gestaoId_fkey";
ALTER TABLE "Participacao" DROP CONSTRAINT "Participacao_membroId_fkey";
ALTER TABLE "Participacao"
    ADD CONSTRAINT "Participacao_gestaoId_fkey" FOREIGN KEY ("gestaoId")
    REFERENCES "Gestao"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Participacao"
    ADD CONSTRAINT "Participacao_membroId_fkey" FOREIGN KEY ("membroId")
    REFERENCES "Membro"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- -----------------------------------------------------------------------------
-- Contatos / redes sociais
-- -----------------------------------------------------------------------------
CREATE TYPE "TipoContato" AS ENUM ('INSTAGRAM', 'EMAIL');

CREATE TABLE "CanalContato" (
    "id" SERIAL NOT NULL,
    "tipo" "TipoContato" NOT NULL,
    "valor" TEXT NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "dataCriacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ultimaAtualizacao" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CanalContato_pkey" PRIMARY KEY ("id")
);
