import { AppError } from '../core/AppError.js';
import { logger } from '../core/logger.js';

export function errorHandler(err, req, res, _next) {
  if (err instanceof AppError) {
    logger.warn(`AppError: ${err.code} - ${err.message}`);
    return res.status(err.statusCode).json({
      error: { code: err.code, message: err.message },
    });
  }

  logger.error(`Unhandled: ${err.message}`, err.stack);
  res.status(500).json({
    error: { code: 'INTERNAL_ERROR', message: 'Internal server error' },
  });
}
