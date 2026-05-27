import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';

import { errorHandler } from './middlewares/errorHandler.js';
import { logger } from './core/logger.js';

import orderRoutes from './components/order/order.routes.js';
import checkoutRoutes, { createCheckoutFormRouter } from './components/checkout/checkout.routes.js';
import responseRoutes from './components/response/response.routes.js';
import webhookRoutes from './components/webhook/webhook.routes.js';

import { count } from './core/store.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:"],
      formAction: ["'self'", "https://sandbox.checkout.payulatam.com", "https://checkout.payulatam.com"],
    },
  },
}));
app.use(cors());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/orders', orderRoutes);
app.use('/api/checkout', checkoutRoutes);
app.use('/checkout', createCheckoutFormRouter());
app.use('/api/webhook', webhookRoutes);
app.use('/payment/response', responseRoutes);

app.get('/api/orders', (_req, res) => {
  res.json({ count: count() });
});

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    ordersInMemory: count(),
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT} [${process.env.NODE_ENV || 'development'}]`);
  logger.info(`PayU mode: ${process.env.PAYU_TEST === '1' ? 'SANDBOX' : 'PRODUCTION'}`);
});

export default app;
