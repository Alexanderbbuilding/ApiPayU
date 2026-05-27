import { AppError } from '../../core/AppError.js';

export function validateCheckoutRequest(referenceCode) {
  if (!referenceCode || typeof referenceCode !== 'string' || !referenceCode.trim()) {
    throw new AppError('referenceCode is required', 400, 'VALIDATION_ERROR');
  }
}
