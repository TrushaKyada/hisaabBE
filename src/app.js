import express from 'express';
import cors from 'cors';
import { errorHandler } from './middlewares/errorHandler.js';
import apiRouter from './routes/index.js';

const app = express();

// Standard middlewares
app.use(cors({
  origin: '*', // Customize for production
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Base API route
app.use('/api/v1', apiRouter);

// Basic health check route
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date(),
    service: 'Hisaab Server'
  });
});

// Fallback for unmatched routes
app.use('*', (req, res) => {
  res.status(404).json({
    error: `Route ${req.originalUrl} not found`
  });
});

// Global error handling middleware
app.use(errorHandler);

export default app;
