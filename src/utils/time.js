'use strict';
const dayjs = require('dayjs');

const now = () => dayjs().toISOString();
const formatDate = (iso) => dayjs(iso).format('YYYY-MM-DD');

module.exports = { now, formatDate };
