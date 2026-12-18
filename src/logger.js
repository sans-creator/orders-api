'use strict';
const { styleText } = require('node:util');

// chalk >=5 is ESM-only and cannot be require()d under Jest, so use Node's
// built-in styleText. validateStream:false forces colour for deterministic
// output (also in tests / CI).
const c = Object.fromEntries(
  ['green', 'yellow', 'red', 'white'].map((n) => [
    n,
    (s) => styleText(n, s, { validateStream: false }),
  ]),
);

function format(level, message) {
  const paint = { info: c.green, warn: c.yellow, error: c.red }[level] || c.white;
  return `${paint(level.toUpperCase())} ${message}`;
}

function log(level, message) {
  const line = format(level, message);
  if (process.env.NODE_ENV !== 'test') console.log(line);
  return line;
}

module.exports = {
  format,
  info: (m) => log('info', m),
  warn: (m) => log('warn', m),
  error: (m) => log('error', m),
};
