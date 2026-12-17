'use strict';
require('dotenv').config();

module.exports = {
  port: Number(process.env.PORT) || 3000,
  corsOrigins: (process.env.CORS_ORIGINS || 'http://localhost:3000')
    .split(',')
    .map((o) => o.trim())
    .filter((o) => o && o !== '*'),
  paymentApiUrl: process.env.PAYMENT_API_URL || 'http://localhost:4010',
};
