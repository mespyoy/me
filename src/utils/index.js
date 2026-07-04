function greet(name) {
  return `Hello, ${name}!`;
}

function formatDate(date) {
  return new Intl.DateTimeFormat('zh-CN').format(date);
}

function generateId() {
  return Math.random().toString(36).substring(2, 11);
}

module.exports = {
  greet,
  formatDate,
  generateId,
};
