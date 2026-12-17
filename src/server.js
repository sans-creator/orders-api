'use strict';
const { Command } = require('commander');
const config = require('./config');
const { createApp } = require('./app');
const logger = require('./logger');

const program = new Command();
program.option('-p, --port <number>', 'port to listen on', config.port);
program.parse(process.argv);

const port = Number(program.opts().port);
createApp().listen(port, () => logger.info(`orders-api listening on ${port}`));
