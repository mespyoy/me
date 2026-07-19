import { hello } from '../src';

describe('hello function', () => {
  it('should return a greeting message', () => {
    expect(hello('World')).toBe('Hello, World!');
  });

  it('should handle empty name', () => {
    expect(hello('')).toBe('Hello, !');
  });
});
