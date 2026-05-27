import crypto from 'crypto';
import { save } from '../../core/store.js';

export function createOrder(data) {
  const shortId = crypto.randomUUID().slice(0, 8);
  const referenceCode = `${shortId}-${Math.floor(Date.now() / 1000)}`;

  const order = {
    referenceCode,
    description: data.description,
    amount: data.amount,
    currency: data.currency,
    buyerEmail: data.buyerEmail,
    buyerFullName: data.buyerFullName,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  save(referenceCode, order);

  return {
    referenceCode,
    amount: order.amount,
    currency: order.currency,
    status: order.status,
    checkoutUrl: `/api/checkout/${referenceCode}`,
  };
}
