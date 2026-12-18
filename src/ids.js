'use strict';
const { randomUUID } = require('node:crypto');

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function newOrderId() {
  return `ord_${randomUUID()}`;
}

function isOrderId(id) {
  if (typeof id !== 'string' || !id.startsWith('ord_')) return false;
  const raw = id.slice(4);
  return UUID_V4.test(raw);
}

module.exports = { newOrderId, isOrderId };
