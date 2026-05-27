import { mapStatePol } from '../../core/payu.js';
import { findByReferenceCode, update } from '../../core/store.js';
import { logger } from '../../core/logger.js';

export function processWebhook(data, signatureValid) {
  const { referenceCode, TX_VALUE, currency, statePol,
          transactionId, paymentMethod } = data;

  if (!referenceCode) {
    logger.warn('Webhook received without referenceCode');
    return;
  }

  const status = mapStatePol(statePol);
  const order = findByReferenceCode(referenceCode);

  if (order) {
    update(referenceCode, {
      status,
      transactionId: transactionId || order.transactionId || '',
      paymentMethod: paymentMethod || order.paymentMethod || '',
      updatedAt: new Date().toISOString(),
      confirmedByWebhook: true,
      rawWebhookResponse: data,
    });
    logger.info(`Webhook processed for ${referenceCode}: status=${status}, state_pol=${statePol}`);
  } else {
    logger.warn(`Webhook received for unknown order ${referenceCode}`);
  }

  logger.info('Webhook result', {
    referenceCode,
    state_pol: statePol,
    status,
    transactionId: transactionId || '',
    signatureValid,
  });
}
