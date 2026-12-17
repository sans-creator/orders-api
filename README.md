# orders-api

**This repository is a purpose-built fixture for the Dependency Night Shift hackathon.**
Its dependencies are **deliberately stale** (pinned to exact, roughly two-year-old versions) so
an automated dependency-upgrade system has realistic work to do. Do not use it as a real service.

- CommonJS (no ESM), npm, Node 22, Jest, Express 4.
- Group A (clean upgrades): dotenv, dayjs, commander, cors, morgan, lodash
- Group B (break on major upgrade, each used in exactly one module):
  chalk -> `src/logger.js`, uuid -> `src/ids.js`, axios -> `src/paymentClient.js`, glob -> `src/fixtures.js`
- Group C (human-handled majors): express 4, eslint 8

```
npm install
npm test
npm start
```

Routes: `GET /health`, `POST /orders`, `GET /orders`, `GET /orders/:id`.
