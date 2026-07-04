const { greet, formatDate, generateId } = require('../src/utils');

describe('utils', () => {
  describe('greet', () => {
    it('should return a greeting message', () => {
      expect(greet('World')).toBe('Hello, World!');
    });

    it('should handle empty name', () => {
      expect(greet('')).toBe('Hello, !');
    });
  });

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date('2024-01-15');
      expect(formatDate(date)).toContain('2024');
    });
  });

  describe('generateId', () => {
    it('should generate a unique id', () => {
      const id1 = generateId();
      const id2 = generateId();
      expect(id1).not.toBe(id2);
    });

    it('should generate id with correct length', () => {
      const id = generateId();
      expect(id.length).toBe(9);
    });
  });
});
