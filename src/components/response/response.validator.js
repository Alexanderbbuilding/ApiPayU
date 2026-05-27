export function validateResponseParams(query) {
  return {
    merchantId: query.merchantId || '',
    referenceCode: query.referenceCode || '',
    TX_VALUE: query.TX_VALUE || '',
    currency: query.currency || '',
    transactionState: query.transactionState || '',
    lapPaymentMethod: query.lapPaymentMethod || '',
    transactionId: query.transactionId || '',
    message: query.message || '',
    polResponseCode: query.polResponseCode || '',
    signature: query.signature || '',
    polPaymentMethod: query.polPaymentMethod || '',
    polTransactionState: query.polTransactionState || '',
    pseBank: query.pseBank || '',
    pseReference1: query.pseReference1 || '',
    pseReference2: query.pseReference2 || '',
    pseReference3: query.pseReference3 || '',
    extra1: query.extra1 || '',
    extra2: query.extra2 || '',
  };
}
