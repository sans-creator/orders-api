const logger = require('../src/logger');

test('info is rendered green with ANSI codes', () => {
  expect(logger.info('hello')).toBe('\u001b[32mINFO\u001b[39m hello');
});

test('error is rendered red with ANSI codes', () => {
  expect(logger.error('boom')).toBe('\u001b[31mERROR\u001b[39m boom');
});
