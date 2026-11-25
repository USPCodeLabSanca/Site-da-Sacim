import { Router } from 'express';
import { asyncHandler } from '../../helpers/asyncHandler.js';
import { requireAdmin } from '../../middlewares/requireAdmin.js';
import { createNews, deleteNews, getNews, updateNews } from './news.controller.js';

export const newsRoutes = Router();

newsRoutes.get('/:id', asyncHandler(getNews));
newsRoutes.post('/', requireAdmin, asyncHandler(createNews));
newsRoutes.patch('/:id', requireAdmin, asyncHandler(updateNews));
newsRoutes.delete('/:id', requireAdmin, asyncHandler(deleteNews));
