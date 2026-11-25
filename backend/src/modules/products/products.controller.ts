import type { RequestHandler } from 'express';
import { parseId } from '../../helpers/parseId.js';
import * as productsService from './products.service.js';
import type { CreateProductInput, UpdateProductInput } from './products.types.js';

/** POST /api/products — responde 201 com o produto criado. */
export const createProduct: RequestHandler = async (req, res) =>
  res
    .status(201)
    .json(await productsService.createProduct(req.body as CreateProductInput));

/** GET /api/products/:id */
export const getProduct: RequestHandler = async (req, res) =>
  res.json(await productsService.getProduct(parseId(req.params.id)));

/** PATCH /api/products/:id */
export const updateProduct: RequestHandler = async (req, res) =>
  res.json(
    await productsService.updateProduct(
      parseId(req.params.id),
      req.body as UpdateProductInput,
    ),
  );

/** DELETE /api/products/:id — responde 204. */
export const deleteProduct: RequestHandler = async (req, res) => {
  await productsService.deleteProduct(parseId(req.params.id));
  return res.status(204).send();
};
