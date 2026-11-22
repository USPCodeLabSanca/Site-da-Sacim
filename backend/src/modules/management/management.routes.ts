import { Router } from 'express';
import { asyncHandler } from '../../helpers/asyncHandler.js';
import { requireAdmin } from '../../middlewares/requireAdmin.js';
import {
  createManagement,
  createMember,
  deleteManagement,
  deleteMember,
  getManagement,
  getMember,
  updateManagement,
  updateMember,
} from './management.controller.js';

export const managementRoutes = Router();

managementRoutes.get('/:id', asyncHandler(getManagement));
managementRoutes.post('/', requireAdmin, asyncHandler(createManagement));
managementRoutes.patch('/:id', requireAdmin, asyncHandler(updateManagement));
managementRoutes.delete('/:id', requireAdmin, asyncHandler(deleteManagement));

export const memberRoutes = Router();

memberRoutes.get('/:id', asyncHandler(getMember));
memberRoutes.post('/', requireAdmin, asyncHandler(createMember));
memberRoutes.patch('/:id', requireAdmin, asyncHandler(updateMember));
memberRoutes.delete('/:id', requireAdmin, asyncHandler(deleteMember));
