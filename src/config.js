'use strict';
require('dotenv').config();

module.exports = {
  port: Number(process.env.PORT) || 3000,
  paymentApiUrl: process.env.PAYMENT_API_URL || 'http://localhost:4010',
};
