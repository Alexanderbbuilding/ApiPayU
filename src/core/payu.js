import { createHash } from 'crypto';

export function generateSignature(...parts) {
  return createHash('md5').update(parts.join('~')).digest('hex');
}

export function signCheckout(referenceCode, amount, currency) {
  return generateSignature(
    process.env.PAYU_API_KEY,
    process.env.PAYU_MERCHANT_ID,
    referenceCode,
    amount,
    currency
  );
}

export function signResponse(referenceCode, txValue, currency, transactionState) {
  return generateSignature(
    process.env.PAYU_API_KEY,
    process.env.PAYU_MERCHANT_ID,
    referenceCode,
    txValue,
    currency,
    transactionState
  );
}

export function signWebhook(referenceCode, txValue, currency, statePol) {
  return generateSignature(
    process.env.PAYU_API_KEY,
    process.env.PAYU_MERCHANT_ID,
    referenceCode,
    txValue,
    currency,
    statePol
  );
}

export function mapStatePol(stateCode) {
  const map = { '4': 'approved', '6': 'rejected', '7': 'pending', '104': 'error' };
  return map[String(stateCode)] ?? 'unknown';
}

export function getCheckoutUrl() {
  return process.env.PAYU_TEST === '1'
    ? 'https://sandbox.checkout.payulatam.com/ppp-web-gateway-payu/'
    : 'https://checkout.payulatam.com/ppp-web-gateway-payu/';
}
