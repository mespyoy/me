const { greet } = require('../src');

describe('greet function', () => {
  it('should return greeting message', () => {
    expect(greet('World')).toBe('Hello, World!');
  });

  it('should handle empty string', () => {
    expect(greet('')).toBe('Hello, !');
  });

  it('should handle special characters', () => {
    expect(greet('Test@123')).toBe('Hello, Test@123!');
  });
});