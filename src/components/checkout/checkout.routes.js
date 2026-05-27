import { Router } from 'express';
import { asyncHandler } from '../../middlewares/asyncHandler.js';
import { validateCheckoutRequest } from './checkout.validator.js';
import { buildCheckoutPayload, buildCheckoutHtml } from './checkout.component.js';

const router = Router();

router.get('/:referenceCode', asyncHandler(async (req, res) => {
  validateCheckoutRequest(req.params.referenceCode);
  const payload = buildCheckoutPayload(req.params.referenceCode);
  res.json(payload);
}));

export function createCheckoutFormRouter() {
  const formRouter = Router();
  formRouter.get('/:referenceCode', asyncHandler(async (req, res) => {
    validateCheckoutRequest(req.params.referenceCode);
    const html = buildCheckoutHtml(req.params.referenceCode);
    res.type('html').send(html);
  }));
  return formRouter;
}

export default router;
