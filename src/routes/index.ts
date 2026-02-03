import { Router } from 'express';
import { StatusCodes } from 'http-status-codes';

const router = Router();

// Basic health check route
router.get('/', (req, res) => {
  res.status(StatusCodes.OK).json({
    status: 'success',
    message: 'API is running successfully!',
  });
});

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(StatusCodes.OK).json({
    status: 'success',
    message: 'Health check passed',
  });
});

// 404 handler for undefined routes
router.use((req, res) => {
  res.status(StatusCodes.NOT_FOUND).json({
    status: 'fail',
    message: `Route ${req.originalUrl} not found`,
  });
});

export default router;