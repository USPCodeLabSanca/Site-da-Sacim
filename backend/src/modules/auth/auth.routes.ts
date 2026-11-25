import { Router } from 'express';
import { asyncHandler } from '../../helpers/asyncHandler.js';
import { login } from './auth.controller.js';

export const authRoutes = Router();

authRoutes.post('/login', asyncHandler(login));
