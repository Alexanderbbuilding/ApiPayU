import { AppError } from '../../core/AppError.js';

export function validateCreateOrder(body) {
  const errors = [];

  if (!body.description || typeof body.description !== 'string') {
    errors.push('description is required and must be a string');
  } else if (body.description.length > 255) {
    errors.push('description must not exceed 255 characters');
  }

  if (body.amount === undefined || body.amount === null) {
    errors.push('amount is required');
  } else {
    const num = Number(body.amount);
    if (!Number.isFinite(num) || num <= 0) {
      errors.push('amount must be a positive number');
    } else {
      const parts = String(body.amount).split('.');
      if (parts.length === 2 && parts[1].length > 2) {
        errors.push('amount must have at most 2 decimal places');
      }
    }
  }

  if (!body.currency || !['COP', 'USD'].includes(body.currency)) {
    errors.push('currency must be COP or USD');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!body.buyerEmail || !emailRegex.test(body.buyerEmail)) {
    errors.push('buyerEmail must be a valid email');
  }

  if (!body.buyerFullName || typeof body.buyerFullName !== 'string' || !body.buyerFullName.trim()) {
    errors.push('buyerFullName is required and must be a non-empty string');
  }

  if (errors.length > 0) {
    throw new AppError(errors.join('; '), 400, 'VALIDATION_ERROR');
  }

  return {
    description: body.description.trim(),
    amount: Number(body.amount).toFixed(2),
    currency: body.currency,
    buyerEmail: body.buyerEmail,
    buyerFullName: body.buyerFullName.trim(),
  };
}
