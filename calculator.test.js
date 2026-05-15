const { add, subtract, multiply, divide } = require('./calculator');

describe('calculator', () => {
  describe('add', () => {
    test('adds positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });
    test('adds negative numbers', () => {
      expect(add(-2, -3)).toBe(-5);
    });
  });

  describe('subtract', () => {
    test('subtracts numbers', () => {
      expect(subtract(10, 4)).toBe(6);
    });
  });

  describe('multiply', () => {
    test('multiplies numbers', () => {
      expect(multiply(3, 4)).toBe(12);
    });
    test('multiplying by zero gives zero', () => {
      expect(multiply(99, 0)).toBe(0);
    });
  });

  describe('divide', () => {
    test('divides numbers', () => {
      expect(divide(20, 5)).toBe(4);
    });
    test('throws on divide by zero', () => {
      expect(() => divide(1, 0)).toThrow('Cannot divide by zero');
    });
  });
});
