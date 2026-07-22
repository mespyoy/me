const env = process.env.NODE_ENV || 'development';

const config = {
  development: {
    env: 'development',
    port: 3000,
    debug: true,
  },
  production: {
    env: 'production',
    port: process.env.PORT || 8080,
    debug: false,
  },
  test: {
    env: 'test',
    port: 3001,
    debug: true,
  },
};

module.exports = config[env];
