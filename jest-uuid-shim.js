'use strict';
// uuid >= 12 is ESM-only and Jest's CommonJS runtime cannot parse it.
// Load the real package through Node's native require(esm) (Node >= 22.12).
const { createRequire } = process.getBuiltinModule('node:module');
module.exports = createRequire(__filename)('uuid');
