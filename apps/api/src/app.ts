import cors from 'cors';
import express, { type ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { createDataRouter } from './routes/dataRoutes.js';

export const createApp = () => {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '100kb' }));
  app.get('/api/health', (_request, response) => response.json({ status: 'ok' }));
  app.use('/api/data', createDataRouter());

  const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
    if (error instanceof ZodError) {
      response.status(400).json({ error: 'Invalid request payload', details: error.flatten() });
      return;
    }
    console.error(error);
    response.status(500).json({ error: 'Internal server error' });
  };
  app.use(errorHandler);
  return app;
};
