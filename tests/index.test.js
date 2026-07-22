describe('index.js', () => {
  describe('greeting', () => {
    it('should return a greeting message', () => {
      const greeting = require('../src/index').greeting;
      expect(greeting('World')).toBe('Hello, World!');
    });

    it('should return a greeting for different names', () => {
      const greeting = require('../src/index').greeting;
      expect(greeting('Alice')).toBe('Hello, Alice!');
      expect(greeting('Bob')).toBe('Hello, Bob!');
    });
  });
});
