'use strict';
const { newOrderId } = require('./ids');
const { now } = require('./utils/time');
const { total, newestFirst } = require('./utils/collections');

function createOrderService() {
  const orders = new Map();

  return {
    create({ customer, items }) {
      if (!customer || typeof customer !== 'string') throw new Error('customer is required');
      if (!Array.isArray(items) || items.length === 0) throw new Error('items must be a non-empty array');
      const order = { id: newOrderId(), customer, items, total: total(items), createdAt: now() };
      orders.set(order.id, order);
      return order;
    },
    get: (id) => orders.get(id) || null,
    list: () => newestFirst([...orders.values()]),
  };
}

module.exports = { createOrderService };
