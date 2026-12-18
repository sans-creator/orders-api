'use strict';
const axios = require('axios');

const baseURL = () => process.env.PAYMENT_API_URL || 'http://localhost:4010';

async function charge(orderId, amount) {
  try {
    const res = await axios.post(`${baseURL()}/charges`, { orderId, amount }, { timeout: 2000 });
    return { ok: true, status: res.status, chargeId: res.data.id };
  } catch (error) {
    if (error.response) {
      // axios 0.x: server replied with non-2xx; body is on error.response.data
      return {
        ok: false,
        status: error.response.status,
        code: error.response.data && error.response.data.error && error.response.data.error.code,
        message: error.response.data && error.response.data.error && error.response.data.error.message,
        requestHeaders: { ...(error.config.headers.toJSON ? error.config.headers.toJSON() : error.config.headers) },
      };
    }
    return { ok: false, status: null, code: 'NETWORK_ERROR', message: error.message };
  }
}

module.exports = { charge };
