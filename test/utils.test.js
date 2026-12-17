const { total } = require('../src/utils/collections');
const { formatDate } = require('../src/utils/time');

test('total rounds to 2 decimals', () => {
  expect(total([{ qty: 3, price: 0.1 }])).toBe(0.3);
});

test('formatDate formats ISO date', () => {
  expect(formatDate('2024-03-05T10:00:00Z')).toMatch(/^2024-03-0[45]$/);
});
