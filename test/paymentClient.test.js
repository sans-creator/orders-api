const http = require('http');
const { charge } = require('../src/paymentClient');

let server;
beforeAll((done) => {
  // Real HTTP layer on loopback, so axios's own error construction is exercised.
  server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    if (req.url === '/charges') {
      res.statusCode = process.env.FAKE_STATUS ? Number(process.env.FAKE_STATUS) : 201;
      res.end(
        res.statusCode === 402
          ? JSON.stringify({ error: { code: 'CARD_DECLINED', message: 'Card declined' } })
          : JSON.stringify({ id: 'ch_1' })
      );
    }
  });
  server.listen(0, '127.0.0.1', () => {
    process.env.PAYMENT_API_URL = `http://127.0.0.1:${server.address().port}`;
    done();
  });
});
afterAll((done) => {
  server.closeAllConnections();
  server.close(() => done());
});
afterEach(() => delete process.env.FAKE_STATUS);

test('success path returns charge id', async () => {
  const r = await charge('ord_1', 10);
  expect(r).toEqual({ ok: true, status: 201, chargeId: 'ch_1' });
});

test('error path reads error.response.status and body shape (axios 0.x)', async () => {
  process.env.FAKE_STATUS = '402';
  const r = await charge('ord_1', 10);
  expect(r.ok).toBe(false);
  expect(r.status).toBe(402);
  expect(r.code).toBe('CARD_DECLINED');
  expect(r.message).toBe('Card declined');
});

test('0.x request config headers are a plain object', async () => {
  process.env.FAKE_STATUS = '402';
  const r = await charge('ord_1', 10);
  expect(Object.getPrototypeOf(r.requestHeaders)).toBe(Object.prototype);
});

test('network failure has no response', async () => {
  process.env.PAYMENT_API_URL = 'http://127.0.0.1:1';
  const r = await charge('ord_1', 10);
  expect(r.status).toBeNull();
  expect(r.code).toBe('NETWORK_ERROR');
});
