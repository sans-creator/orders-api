const { createOrderService } = require('../src/orderService');

const items = [{ sku: 'A', qty: 2, price: 10.5 }, { sku: 'B', qty: 1, price: 4 }];

test('create computes total and stores order', () => {
  const s = createOrderService();
  const o = s.create({ customer: 'al', items });
  expect(o.total).toBe(25);
  expect(s.get(o.id)).toEqual(o);
});

test('create validates input', () => {
  const s = createOrderService();
  expect(() => s.create({ items })).toThrow('customer');
  expect(() => s.create({ customer: 'x', items: [] })).toThrow('items');
});

test('list returns newest first; get unknown is null', () => {
  const s = createOrderService();
  const a = s.create({ customer: 'a', items });
  const b = s.create({ customer: 'b', items });
  expect(s.list()).toHaveLength(2);
  expect(new Set(s.list().map((o) => o.id))).toEqual(new Set([a.id, b.id]));
  expect(s.get('missing')).toBeNull();
});
