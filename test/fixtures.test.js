jest.mock('glob', () => {
  const actual = jest.requireActual('glob');
  return jest.fn((...args) => actual(...args));
});
const glob = require('glob');
const { loadFixtures } = require('../src/fixtures');

test('loads fixture JSON files', async () => {
  const data = await loadFixtures();
  expect(data.map((d) => d.id)).toEqual(['fx-1', 'fx-2']);
});

test('uses glob callback API', async () => {
  glob.mockClear();
  await loadFixtures();
  expect(glob).toHaveBeenCalledTimes(1);
  const args = glob.mock.calls[0];
  expect(args[0]).toBe('*.json');
  expect(typeof args[args.length - 1]).toBe('function');
});
