import type { ProductSize } from '@prisma/client';

/** Dados para cadastrar um produto. */
export interface CreateProductInput {
  name: string;
  category: string;
  description: string;
  price: number;
  imageUrl: string;
  /** Omitir ou enviar [] para itens sem tamanho. */
  sizes?: ProductSize[];
  colors?: string[];
  /** Link do formulário usado pelo botão "Comprar". */
  purchaseUrl?: string | null;
}

export type UpdateProductInput = Partial<CreateProductInput>;
