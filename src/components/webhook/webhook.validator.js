import { logger } from '../../core/logger.js';

export function validateWebhookBody(body) {
  const required = ['reference_code', 'referenceCode', 'reference_pol'];
  const hasRef = required.some(k => body[k]);

  if (!hasRef) {
    logger.warn('Webhook body missing reference identifier');
    return null;
  }

  return {
    referenceCode: body.reference_code || body.referenceCode || body.reference_pol || '',
    TX_VALUE: body.TX_VALUE || body.value || '0',
    currency: body.currency || '',
    statePol: String(body.state_pol || body.transactionState || ''),
    transactionId: body.transaction_id || body.transactionId || body.transactionId || '',
    signature: body.signature || '',
    paymentMethod: body.payment_method || body.lapPaymentMethod || '',
    pseBank: body.pse_bank || body.pseBank || '',
    responseCode: body.response_code || body.polResponseCode || '',
  };
}
