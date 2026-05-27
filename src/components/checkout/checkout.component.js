import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { signCheckout, getCheckoutUrl } from '../../core/payu.js';
import { findByReferenceCode } from '../../core/store.js';
import { AppError } from '../../core/AppError.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VIEWS_DIR = path.resolve(__dirname, '../../views');

function getFields(referenceCode) {
  const order = findByReferenceCode(referenceCode);
  if (!order) throw new AppError('Order not found', 404, 'NOT_FOUND');
  if (order.status !== 'pending') throw new AppError('Order already processed', 409, 'CONFLICT');

  const signature = signCheckout(referenceCode, order.amount, order.currency);
  const baseUrl = process.env.BASE_URL || 'http://localhost:3000';

  return {
    action: getCheckoutUrl(),
    fields: {
      merchantId: process.env.PAYU_MERCHANT_ID,
      accountId: process.env.PAYU_ACCOUNT_ID,
      description: order.description,
      referenceCode,
      amount: order.amount,
      tax: '0',
      taxReturnBase: '0',
      currency: order.currency,
      signature,
      test: process.env.PAYU_TEST === '1' ? '1' : '0',
      buyerEmail: order.buyerEmail,
      buyerFullName: order.buyerFullName,
      responseUrl: `${baseUrl}/payment/response`,
      confirmationUrl: `${baseUrl}/api/webhook/payu/confirmation`,
      lng: 'es',
    },
  };
}

export function buildCheckoutPayload(referenceCode) {
  const { action, fields } = getFields(referenceCode);
  return { action, method: 'POST', fields };
}

export function buildCheckoutHtml(referenceCode) {
  const { action, fields } = getFields(referenceCode);
  const template = fs.readFileSync(path.join(VIEWS_DIR, 'checkout.html'), 'utf-8');
  let html = template.replaceAll('{{action}}', action);
  for (const [key, value] of Object.entries(fields)) {
    html = html.replaceAll(`{{${key}}}`, String(value ?? ''));
  }
  return html;
}
