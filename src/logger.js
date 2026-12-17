'use strict';
const chalk = require('chalk');

// Force colour level 1 so output is deterministic (also in tests / CI).
const c = new chalk.Instance({ level: 1 });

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
