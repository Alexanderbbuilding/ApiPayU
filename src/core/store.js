const orders = new Map();

export function save(referenceCode, orderData) {
  orders.set(referenceCode, orderData);
}

export function findByReferenceCode(referenceCode) {
  return orders.get(referenceCode) ?? null;
}

export function update(referenceCode, data) {
  const existing = orders.get(referenceCode);
  if (!existing) return null;
  const updated = { ...existing, ...data };
  orders.set(referenceCode, updated);
  return updated;
}

export function count() {
  return orders.size;
}

export function getAll() {
  return Array.from(orders.values());
}
