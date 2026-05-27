import { Router } from 'express';
import { asyncHandler } from '../../middlewares/asyncHandler.js';
import { validateCreateOrder } from './order.validator.js';
import { createOrder } from './order.component.js';
import { findByReferenceCode } from '../../core/store.js';
import { AppError } from '../../core/AppError.js';

const router = Router();

router.post('/', asyncHandler(async (req, res) => {
  const data = validateCreateOrder(req.body);
  const result = createOrder(data);
  res.status(201).json(result);
}));

router.get('/:referenceCode', asyncHandler(async (req, res) => {
  const order = findByReferenceCode(req.params.referenceCode);
  if (!order) throw new AppError('Order not found', 404, 'NOT_FOUND');
  res.json(order);
}));

export default router;
