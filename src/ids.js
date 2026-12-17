'use strict';
const { v4: uuidv4, validate, version } = require('uuid');

function newOrderId() {
  return `ord_${uuidv4()}`;
}

function isOrderId(id) {
  if (typeof id !== 'string' || !id.startsWith('ord_')) return false;
  const raw = id.slice(4);
  return validate(raw) && version(raw) === 4;
}

module.exports = { newOrderId, isOrderId };
