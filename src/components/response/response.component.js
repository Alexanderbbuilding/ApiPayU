import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { signResponse, mapStatePol } from '../../core/payu.js';
import { findByReferenceCode, update } from '../../core/store.js';
import { logger } from '../../core/logger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VIEWS_DIR = path.resolve(__dirname, '../../views');

function readView(name) {
  return fs.readFileSync(path.join(VIEWS_DIR, name), 'utf-8');
}

function renderHtml(template, vars) {
  let html = template;
  for (const [key, value] of Object.entries(vars)) {
    html = html.replaceAll(`{{${key}}}`, String(value ?? ''));
  }
  return html;
}

export function processPaymentResponse(params) {
  const { referenceCode, TX_VALUE, currency, transactionState, signature,
          transactionId, lapPaymentMethod, message, polResponseCode } = params;

  let status = 'unknown';
  let viewFile = 'response-success.html';

  const amountForSig = String(parseFloat(TX_VALUE).toFixed(1));
  const expectedSig = signResponse(referenceCode, amountForSig, currency, transactionState);
  const sigValid = expectedSig === signature;

  if (!sigValid) {
    logger.warn(`Response signature mismatch for ${referenceCode}`);
    const template = readView('response-rejected.html');
    return renderHtml(template, {
      referenceCode, amount: TX_VALUE, currency, message: 'Respuesta no auténtica',
      transactionId: '', paymentMethod: '', status: 'error', responseCode: '',
    });
  }

  status = mapStatePol(transactionState);

  const order = findByReferenceCode(referenceCode);
  if (order) {
    update(referenceCode, {
      status,
      transactionId: transactionId || '',
      paymentMethod: lapPaymentMethod || '',
      responseCode: polResponseCode || '',
      updatedAt: new Date().toISOString(),
      rawPayuResponse: params,
    });
    logger.info(`Order ${referenceCode} updated to ${status} via response`);
  } else {
    logger.warn(`Order ${referenceCode} not found in store during response processing`);
  }

  if (status === 'APPROVED') viewFile = 'response-success.html';
  else if (status === 'PENDING') viewFile = 'response-pending.html';

  const template = readView(viewFile);
  return renderHtml(template, {
    referenceCode,
    amount: TX_VALUE,
    currency,
    message: message || '',
    transactionId: transactionId || '',
    paymentMethod: lapPaymentMethod || '',
    status,
    responseCode: polResponseCode || '',
  });
}
