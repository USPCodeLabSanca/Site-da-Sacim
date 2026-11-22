import type { NewsBlockLayout, NewsStatus } from '@prisma/client';

export interface NewsBlockImageInput {
  url: string;
  /** Até 300 caracteres. */
  caption?: string | null;
}

/** Imagens por layout: TEXT = 0, TEXT_IMAGE/IMAGE_TEXT = 1, TWO_IMAGES = 2. */
export interface NewsBlockInput {
  layoutType: NewsBlockLayout;
  heading?: string | null;
  body?: string | null;
  images?: NewsBlockImageInput[];
}

/** Dados para criar uma notícia (nasce como rascunho). */
export interface CreateNewsInput {
  title: string;
  category: string;
  summary?: string | null;
  coverImageUrl?: string | null;
  blocks: NewsBlockInput[];
}

/** `status` publica ou volta para rascunho; `blocks` substitui todos os blocos. */
export type UpdateNewsInput = Partial<CreateNewsInput> & { status?: NewsStatus };
