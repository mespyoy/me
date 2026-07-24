const logger = require('./utils/logger');

function greet(name) {
  logger.info(`Greeting ${name}`);
  return `Hello, ${name}!`;
}

module.exports = {
  greet
};