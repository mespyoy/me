import { greet, sum, capitalize } from '../src/utils'

describe('utils', () => {
  describe('greet', () => {
    it('should return greeting message', () => {
      expect(greet('memin')).toBe('Hello, memin!')
    })
  })

  describe('sum', () => {
    it('should return sum of two numbers', () => {
      expect(sum(1, 2)).toBe(3)
      expect(sum(0, 0)).toBe(0)
      expect(sum(-1, 1)).toBe(0)
    })
  })

  describe('capitalize', () => {
    it('should capitalize first letter', () => {
      expect(capitalize('hello')).toBe('Hello')
    })

    it('should handle empty string', () => {
      expect(capitalize('')).toBe('')
    })
  })
})
