'use strict';
const _ = require('lodash');

const total = (items) => _.round(_.sumBy(items, (i) => i.qty * i.price), 2);
const newestFirst = (orders) => _.orderBy(orders, ['createdAt'], ['desc']);

module.exports = { total, newestFirst };
