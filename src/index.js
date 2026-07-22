const logger = require('./utils/logger');
const config = require('../config/config');

logger.info('Application starting...');
logger.info(`Environment: ${config.env}`);

const greeting = (name) => {
  return `Hello, ${name}!`;
};

logger.info(greeting('World'));
logger.info('Application started successfully');

module.exports = {
  greeting,
};
