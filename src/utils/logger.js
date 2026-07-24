function info(message) {
  console.log(`[INFO] ${message}`);
}

function error(message) {
  console.error(`[ERROR] ${message}`);
}

function warn(message) {
  console.warn(`[WARN] ${message}`);
}

module.exports = {
  info,
  error,
  warn
};