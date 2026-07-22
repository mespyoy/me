const timestamp = () => {
  return new Date().toISOString();
};

const info = (message) => {
  console.log(`[${timestamp()}] INFO: ${message}`);
};

const error = (message) => {
  console.error(`[${timestamp()}] ERROR: ${message}`);
};

const warn = (message) => {
  console.warn(`[${timestamp()}] WARN: ${message}`);
};

const debug = (message) => {
  console.debug(`[${timestamp()}] DEBUG: ${message}`);
};

module.exports = {
  info,
  error,
  warn,
  debug,
};
