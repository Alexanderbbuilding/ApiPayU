import { Router } from 'express';
import { asyncHandler } from '../../middlewares/asyncHandler.js';
import { validateResponseParams } from './response.validator.js';
import { processPaymentResponse } from './response.component.js';

const router = Router();

router.get('/', asyncHandler(async (req, res) => {
  const params = validateResponseParams(req.query);
  const html = processPaymentResponse(params);
  res.type('html').send(html);
}));

export default router;
