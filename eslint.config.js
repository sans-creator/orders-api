"use strict";

const nodeGlobals = {
  require: "readonly", module: "writable", exports: "writable", __dirname: "readonly", __filename: "readonly",
  process: "readonly", console: "readonly", Buffer: "readonly", setTimeout: "readonly", clearTimeout: "readonly",
  setInterval: "readonly", clearInterval: "readonly", setImmediate: "readonly", clearImmediate: "readonly",
  URL: "readonly", URLSearchParams: "readonly", fetch: "readonly",
};
const jestGlobals = {
  describe: "readonly", it: "readonly", test: "readonly", expect: "readonly", beforeAll: "readonly",
  beforeEach: "readonly", afterAll: "readonly", afterEach: "readonly", jest: "readonly",
};

module.exports = [
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "commonjs",
      globals: { ...nodeGlobals, ...jestGlobals },
    },
    rules: {
      "no-undef": "error",
      "no-unused-vars": "error",
      "no-dupe-keys": "error",
      "no-unreachable": "error",
      "no-redeclare": "error",
      "no-empty": "error",
    },
  },
];
