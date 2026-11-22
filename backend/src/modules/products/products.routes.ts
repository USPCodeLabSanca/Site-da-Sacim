import { Router } from 'express';
import { asyncHandler } from '../../helpers/asyncHandler.js';
import { requireAdmin } from '../../middlewares/requireAdmin.js';
import {
  createProduct,
  deleteProduct,
  getProduct,
  updateProduct,
} from './products.controller.js';

export const productsRoutes = Router();

productsRoutes.get('/:id', asyncHandler(getProduct));
productsRoutes.post('/', requireAdmin, asyncHandler(createProduct));
productsRoutes.patch('/:id', requireAdmin, asyncHandler(updateProduct));
productsRoutes.delete('/:id', requireAdmin, asyncHandler(deleteProduct));
