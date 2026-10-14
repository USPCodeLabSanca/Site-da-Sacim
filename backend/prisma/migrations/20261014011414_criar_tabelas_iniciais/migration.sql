-- CreateEnum
CREATE TYPE "StatusCompra" AS ENUM ('PENDENTE', 'CONFIRMADA', 'CANCELADA');

-- CreateEnum
CREATE TYPE "StatusRetirada" AS ENUM ('AGUARDANDO_DISPONIBILIDADE', 'DISPONIVEL', 'RETIRADO');

-- CreateEnum
CREATE TYPE "StatusNoticia" AS ENUM ('RASCUNHO', 'PUBLICADA', 'EXCLUÍDA');

-- CreateEnum
CREATE TYPE "TipoBloco" AS ENUM ('DUAS_IMAGENS', 'TEXTO', 'TEXTO_IMAGEM', 'IMAGEM_TEXTO');

-- CreateTable
CREATE TABLE "Administrador" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senhaHash" TEXT NOT NULL,

    CONSTRAINT "Administrador_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Produto" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "preco" DECIMAL(65,30) NOT NULL,
    "adminId" INTEGER,

    CONSTRAINT "Produto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VariacaoProduto" (
    "id" SERIAL NOT NULL,
    "tamanho" VARCHAR(2),
    "cor" TEXT,
    "outros" TEXT,
    "qtdEstoque" INTEGER NOT NULL,
    "produtoId" INTEGER NOT NULL,

    CONSTRAINT "VariacaoProduto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ImagemProduto" (
    "id" SERIAL NOT NULL,
    "url" TEXT NOT NULL,
    "ordem" INTEGER NOT NULL,
    "produtoId" INTEGER NOT NULL,

    CONSTRAINT "ImagemProduto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Compra" (
    "id" SERIAL NOT NULL,
    "dataCompra" TIMESTAMP(3) NOT NULL,
    "valorTotal" DECIMAL(65,30) NOT NULL,
    "statusCompra" "StatusCompra" NOT NULL DEFAULT 'PENDENTE',
    "statusRetirada" "StatusRetirada" NOT NULL DEFAULT 'AGUARDANDO_DISPONIBILIDADE',
    "nomeComprador" TEXT NOT NULL,
    "emailComprador" TEXT NOT NULL,
    "telefoneComprador" TEXT NOT NULL,
    "comprovanteUrl" TEXT NOT NULL,

    CONSTRAINT "Compra_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ItemCompra" (
    "id" SERIAL NOT NULL,
    "quantidade" INTEGER NOT NULL,
    "precoUnitario" DECIMAL(65,30) NOT NULL,
    "compraId" INTEGER NOT NULL,
    "variacaoProdId" INTEGER NOT NULL,

    CONSTRAINT "ItemCompra_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InstitucionalTexto" (
    "id" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "subtitulo" TEXT,
    "conteudo" TEXT,
    "imagemUrl" TEXT,
    "adminId" INTEGER,

    CONSTRAINT "InstitucionalTexto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ItemHistoria" (
    "id" SERIAL NOT NULL,
    "ano" VARCHAR(5) NOT NULL,
    "conteudo" TEXT NOT NULL,
    "imagemUrl" TEXT NOT NULL,
    "ordemExibicao" INTEGER NOT NULL,

    CONSTRAINT "ItemHistoria_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Gestao" (
    "id" SERIAL NOT NULL,
    "ano" INTEGER NOT NULL,
    "descricao" TEXT,
    "atual" BOOLEAN NOT NULL,

    CONSTRAINT "Gestao_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Membro" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "turma" TEXT NOT NULL,

    CONSTRAINT "Membro_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Participacao" (
    "gestaoId" INTEGER NOT NULL,
    "membroId" INTEGER NOT NULL,
    "cargo" TEXT NOT NULL DEFAULT 'Membro',

    CONSTRAINT "Participacao_pkey" PRIMARY KEY ("gestaoId","membroId")
);

-- CreateTable
CREATE TABLE "Noticia" (
    "id" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "resumo" TEXT,
    "dataCriacao" TIMESTAMP(3) NOT NULL,
    "dataPublicacao" TIMESTAMP(3) NOT NULL,
    "ultimaAtualizacao" TIMESTAMP(3) NOT NULL,
    "status" "StatusNoticia" NOT NULL DEFAULT 'RASCUNHO',
    "imagemCapaUrl" TEXT,

    CONSTRAINT "Noticia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BlocoNoticia" (
    "id" SERIAL NOT NULL,
    "ordem" INTEGER NOT NULL,
    "tipoLayout" "TipoBloco" NOT NULL,
    "texto" TEXT,
    "noticiaId" INTEGER NOT NULL,

    CONSTRAINT "BlocoNoticia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ImagemBloco" (
    "id" SERIAL NOT NULL,
    "url" TEXT NOT NULL,
    "legenda" VARCHAR(300),
    "ordem" INTEGER NOT NULL,
    "blocoId" INTEGER NOT NULL,

    CONSTRAINT "ImagemBloco_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Produto" ADD CONSTRAINT "Produto_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "Administrador"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VariacaoProduto" ADD CONSTRAINT "VariacaoProduto_produtoId_fkey" FOREIGN KEY ("produtoId") REFERENCES "Produto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ImagemProduto" ADD CONSTRAINT "ImagemProduto_produtoId_fkey" FOREIGN KEY ("produtoId") REFERENCES "Produto"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemCompra" ADD CONSTRAINT "ItemCompra_compraId_fkey" FOREIGN KEY ("compraId") REFERENCES "Compra"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemCompra" ADD CONSTRAINT "ItemCompra_variacaoProdId_fkey" FOREIGN KEY ("variacaoProdId") REFERENCES "VariacaoProduto"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstitucionalTexto" ADD CONSTRAINT "InstitucionalTexto_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "Administrador"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Participacao" ADD CONSTRAINT "Participacao_gestaoId_fkey" FOREIGN KEY ("gestaoId") REFERENCES "Gestao"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Participacao" ADD CONSTRAINT "Participacao_membroId_fkey" FOREIGN KEY ("membroId") REFERENCES "Membro"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BlocoNoticia" ADD CONSTRAINT "BlocoNoticia_noticiaId_fkey" FOREIGN KEY ("noticiaId") REFERENCES "Noticia"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ImagemBloco" ADD CONSTRAINT "ImagemBloco_blocoId_fkey" FOREIGN KEY ("blocoId") REFERENCES "BlocoNoticia"("id") ON DELETE CASCADE ON UPDATE CASCADE;
