const request = require('supertest');
const { createApp } = require('../src/app');

const body = { customer: 'al', items: [{ sku: 'A', qty: 2, price: 5 }] };

test('CORS allows only configured origin', async () => {
  const app = createApp();
  const ok = await request(app).get('/health').set('Origin', 'http://localhost:3000');
  expect(ok.headers['access-control-allow-origin']).toBe('http://localhost:3000');
  const bad = await request(app).get('/health').set('Origin', 'http://evil.example');
  expect(bad.headers['access-control-allow-origin']).toBeUndefined();
});

test('GET /health', async () => {
  const res = await request(createApp()).get('/health');
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ status: 'ok' });
});

test('POST /orders creates, GET /orders/:id fetches', async () => {
  const app = createApp();
  const created = await request(app).post('/orders').send(body);
  expect(created.status).toBe(201);
  expect(created.body.total).toBe(10);
  const got = await request(app).get(`/orders/${created.body.id}`);
  expect(got.status).toBe(200);
  expect(got.body.customer).toBe('al');
});

test('POST /orders rejects invalid body', async () => {
  const res = await request(createApp()).post('/orders').send({});
  expect(res.status).toBe(400);
});

test('GET /orders lists and unknown id 404s', async () => {
  const app = createApp();
  await request(app).post('/orders').send(body);
  expect((await request(app).get('/orders')).body).toHaveLength(1);
  expect((await request(app).get('/orders/nope')).status).toBe(404);
});
