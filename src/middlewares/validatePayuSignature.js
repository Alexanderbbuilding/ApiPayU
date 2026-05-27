import { signWebhook } from '../core/payu.js';
import { logger } from '../core/logger.js';

export function validatePayuSignature(req, res, next) {
  const { referenceCode, TX_VALUE, currency, state_pol } = req.body;
  const receivedSignature = req.body.signature;

  if (!referenceCode || !TX_VALUE || !currency || !state_pol || !receivedSignature) {
    logger.warn('Webhook missing required fields for signature validation');
    return next();
  }

  const expectedSignature = signWebhook(referenceCode, TX_VALUE, currency, state_pol);
  const isValid = expectedSignature === receivedSignature;

  if (!isValid) {
    logger.warn(`Webhook signature mismatch for ${referenceCode}: expected ${expectedSignature}, got ${receivedSignature}`);
  }

  req.signatureValid = isValid;
  next();
}
