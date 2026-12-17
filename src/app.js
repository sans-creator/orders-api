'use strict';
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const config = require('./config');
const { createOrderService } = require('./orderService');

function createApp(service = createOrderService()) {
  const app = express();
  app.use(cors({ origin: config.corsOrigins, methods: ['GET', 'POST'] }));
  app.use(express.json());
  if (process.env.NODE_ENV !== 'test') app.use(morgan('tiny'));

  app.get('/health', (req, res) => res.json({ status: 'ok' }));
  app.post('/orders', (req, res) => {
    try {
      res.status(201).json(service.create(req.body || {}));
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });
  app.get('/orders', (req, res) => res.json(service.list()));
  app.get('/orders/:id', (req, res) => {
    const order = service.get(req.params.id);
    if (!order) return res.status(404).json({ error: 'not found' });
    res.json(order);
  });
  return app;
}

module.exports = { createApp };
