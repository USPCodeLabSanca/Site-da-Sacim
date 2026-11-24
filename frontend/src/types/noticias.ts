export type TipoBloco =
  | 'DUAS_IMAGENS'
  | 'TEXTO'
  | 'TEXTO_IMAGEM'
  | 'IMAGEM_TEXTO';

export interface ImagemBloco {
  id: number | string;
  url: string;
  legenda?: string | null;
  ordem: number;
}

export interface BlocoNoticia {
  id: number | string;
  ordem: number;
  tipoLayout: TipoBloco;
  texto?: string | null;
  imagens: ImagemBloco[];
  subTitle?: string | null;
}

export interface Noticia {
  id: string;
  titulo: string;
  resumo: string;
  categoria: string;
  data: string;
  imagemUrl: string;
  slug?: string;
  bloco?: BlocoNoticia[]; // Mesmo nome da relação no seu model Noticia do Prisma
}