const ids = require('../src/ids');

test('module loads and exposes functions', () => {
  expect(typeof ids.newOrderId).toBe('function');
  expect(typeof require('uuid').v4).toBe('function');
});

test('generated id has ord_ + uuid v4 shape and is unique', () => {
  const a = ids.newOrderId();
  expect(a).toMatch(/^ord_[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  expect(ids.isOrderId(a)).toBe(true);
  expect(ids.newOrderId()).not.toBe(a);
  expect(ids.isOrderId('nope')).toBe(false);
});
