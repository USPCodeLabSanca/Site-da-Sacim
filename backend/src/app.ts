import cors from 'cors';
import express from 'express';
import { errorHandler } from './middlewares/errorHandler.js';
import { authRoutes } from './modules/auth/auth.routes.js';
import { contactRoutes } from './modules/contact/contact.routes.js';
import { managementRoutes, memberRoutes } from './modules/management/management.routes.js';
import { newsRoutes } from './modules/news/news.routes.js';
import { productsRoutes } from './modules/products/products.routes.js';

export const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/managements', managementRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/contact', contactRoutes);

app.use((_req, res) => res.status(404).json({ error: 'Route not found.' }));
app.use(errorHandler);
