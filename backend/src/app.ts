import express from 'express';
import morgan from 'morgan';
import { apiRateLimiter, corsMiddleware, securityHeaders } from './middleware/security';
import authRoutes from './routes/authRoutes';
import complaintRoutes from './routes/complaintRoutes';
import userRoutes from './routes/userRoutes';
import { errorHandler } from './middleware/errorHandler';

export function createApp() {
  const app = express();

  // Core middleware
  app.use(morgan('combined'));
  app.use(express.json());

  // Security & CORS
  app.use(securityHeaders);
  app.use(corsMiddleware);
  app.use(apiRateLimiter);

  // Health check
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // API routes
  app.use('/api/auth', authRoutes);
  app.use('/api/complaints', complaintRoutes);
  app.use('/api/users', userRoutes);

  // Error handler
  app.use(errorHandler);

  return app;
}

