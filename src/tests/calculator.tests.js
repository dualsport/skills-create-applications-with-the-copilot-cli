/**
 * Comprehensive Unit Tests for Calculator Functions
 * Tests all four basic arithmetic operations with edge cases
 */

const { add, subtract, multiply, divide } = require('../calculator-functions');

describe('Calculator Functions', () => {
  // Addition Tests
  describe('Addition', () => {
    test('should add two positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    test('should add two negative numbers', () => {
      expect(add(-5, -3)).toBe(-8);
    });

    test('should add positive and negative numbers', () => {
      expect(add(10, -4)).toBe(6);
    });

    test('should add zero', () => {
      expect(add(5, 0)).toBe(5);
    });

    test('should add multiple numbers', () => {
      expect(add(2, 3, 5)).toBe(10);
    });

    test('should add multiple numbers with negatives', () => {
      expect(add(10, -5, 3, -2)).toBe(6);
    });

    test('should handle decimal numbers', () => {
      expect(add(1.5, 2.5)).toBe(4);
    });

    test('should return 0 when adding nothing', () => {
      expect(add()).toBe(0);
    });

    test('should handle single number', () => {
      expect(add(42)).toBe(42);
    });
  });

  // Subtraction Tests
  describe('Subtraction', () => {
    test('should subtract two positive numbers', () => {
      expect(subtract(10, 4)).toBe(6);
    });

    test('should subtract resulting in negative', () => {
      expect(subtract(5, 10)).toBe(-5);
    });

    test('should subtract negative numbers', () => {
      expect(subtract(10, -5)).toBe(15);
    });

    test('should subtract from zero', () => {
      expect(subtract(0, 5)).toBe(-5);
    });

    test('should subtract zero', () => {
      expect(subtract(10, 0)).toBe(10);
    });

    test('should handle decimal numbers', () => {
      expect(subtract(5.5, 2.3)).toBeCloseTo(3.2);
    });

    test('should subtract same numbers resulting in zero', () => {
      expect(subtract(7, 7)).toBe(0);
    });
  });

  // Multiplication Tests
  describe('Multiplication', () => {
    test('should multiply two positive numbers', () => {
      expect(multiply(45, 2)).toBe(90);
    });

    test('should multiply with zero', () => {
      expect(multiply(5, 0)).toBe(0);
    });

    test('should multiply negative numbers', () => {
      expect(multiply(-3, -4)).toBe(12);
    });

    test('should multiply positive and negative', () => {
      expect(multiply(6, -3)).toBe(-18);
    });

    test('should multiply by one', () => {
      expect(multiply(42, 1)).toBe(42);
    });

    test('should multiply multiple numbers', () => {
      expect(multiply(2, 3, 4)).toBe(24);
    });

    test('should multiply multiple numbers with one zero', () => {
      expect(multiply(5, 0, 10)).toBe(0);
    });

    test('should handle decimal numbers', () => {
      expect(multiply(2.5, 4)).toBe(10);
    });

    test('should return 1 when multiplying nothing', () => {
      expect(multiply()).toBe(1);
    });

    test('should handle single number', () => {
      expect(multiply(7)).toBe(7);
    });
  });

  // Division Tests
  describe('Division', () => {
    test('should divide two positive numbers', () => {
      expect(divide(20, 5)).toBe(4);
    });

    test('should divide resulting in decimal', () => {
      expect(divide(10, 4)).toBe(2.5);
    });

    test('should divide negative by positive', () => {
      expect(divide(-20, 4)).toBe(-5);
    });

    test('should divide positive by negative', () => {
      expect(divide(20, -4)).toBe(-5);
    });

    test('should divide negative by negative', () => {
      expect(divide(-20, -4)).toBe(5);
    });

    test('should divide zero by number', () => {
      expect(divide(0, 5)).toBe(0);
    });

    test('should divide by one', () => {
      expect(divide(42, 1)).toBe(42);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => divide(10, 0)).toThrow('Cannot divide by zero');
    });

    test('should throw error when dividing zero by zero', () => {
      expect(() => divide(0, 0)).toThrow('Cannot divide by zero');
    });

    test('should handle decimal numbers', () => {
      expect(divide(5, 2)).toBe(2.5);
    });
  });

  // Combined/Integration Tests
  describe('Combined Operations (from image examples)', () => {
    test('Example 1: 2 + 3', () => {
      expect(add(2, 3)).toBe(5);
    });

    test('Example 2: 10 - 4', () => {
      expect(subtract(10, 4)).toBe(6);
    });

    test('Example 3: 45 * 2', () => {
      expect(multiply(45, 2)).toBe(90);
    });

    test('Example 4: 20 / 5', () => {
      expect(divide(20, 5)).toBe(4);
    });
  });

  // Edge Cases
  describe('Edge Cases', () => {
    test('should handle very large numbers', () => {
      expect(add(1000000, 2000000)).toBe(3000000);
    });

    test('should handle very small numbers', () => {
      expect(multiply(0.00001, 0.00002)).toBeCloseTo(0.0000000002);
    });

    test('should handle operations with many operands', () => {
      expect(add(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)).toBe(55);
    });

    test('should handle operations with mixed decimal and integer', () => {
      expect(add(5.5, 4, 2.5)).toBe(12);
    });
  });
});
