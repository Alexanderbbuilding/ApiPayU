import { Router } from 'express';
import { asyncHandler } from '../../middlewares/asyncHandler.js';
import { validatePayuSignature } from '../../middlewares/validatePayuSignature.js';
import { validateWebhookBody } from './webhook.validator.js';
import { processWebhook } from './webhook.component.js';

const router = Router();

router.post('/payu/confirmation', validatePayuSignature, asyncHandler(async (req, res) => {
  const data = validateWebhookBody(req.body);
  if (data) {
    processWebhook(data, req.signatureValid);
  }
  res.status(200).end();
}));

export default router;
