import { NotImplementedError } from '../../errors/notImplementedError.js';
import type { CreateProductInput, UpdateProductInput } from './products.types.js';

/** Cadastra um produto, removendo tamanhos repetidos e espaços extras nas cores. */
export const createProduct = async (_input: CreateProductInput): Promise<never> => {
  throw new NotImplementedError('Creating a product');
};

/** Busca um produto pelo id (404 se não existir). */
export const getProduct = async (_id: number): Promise<never> => {
  throw new NotImplementedError('Viewing a product');
};

/** Altera só os campos enviados de um produto (404 se não existir). */
export const updateProduct = async (
  _id: number,
  _input: UpdateProductInput,
): Promise<never> => {
  throw new NotImplementedError('Updating a product');
};

/** Remove um produto (404 se não existir). */
export const deleteProduct = async (_id: number): Promise<never> => {
  throw new NotImplementedError('Deleting a product');
};
