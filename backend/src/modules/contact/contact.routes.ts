import { Router } from 'express';
import { asyncHandler } from '../../helpers/asyncHandler.js';
import { requireAdmin } from '../../middlewares/requireAdmin.js';
import {
  createContactChannel,
  deleteContactChannel,
  getContactChannel,
  updateContactChannel,
} from './contact.controller.js';

export const contactRoutes = Router();

contactRoutes.get('/:id', asyncHandler(getContactChannel));
contactRoutes.post('/', requireAdmin, asyncHandler(createContactChannel));
contactRoutes.patch('/:id', requireAdmin, asyncHandler(updateContactChannel));
contactRoutes.delete('/:id', requireAdmin, asyncHandler(deleteContactChannel));
