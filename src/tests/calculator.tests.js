/**
 * Comprehensive Unit Tests for Calculator Functions
 * Tests all arithmetic operations including new extended operations with edge cases
 */

const { add, subtract, multiply, divide, modulo, power, squareRoot } = require('../calculator-functions');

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

    test('Example 5: 5 % 2 (modulo)', () => {
      expect(modulo(5, 2)).toBe(1);
    });

    test('Example 6: 2 ^ 3 (power)', () => {
      expect(power(2, 3)).toBe(8);
    });

    test('Example 7: √16 (square root)', () => {
      expect(squareRoot(16)).toBe(4);
    });
  });

  // Modulo Tests
  describe('Modulo', () => {
    test('should calculate modulo of two positive numbers', () => {
      expect(modulo(5, 2)).toBe(1);
    });

    test('should calculate modulo resulting in zero', () => {
      expect(modulo(10, 5)).toBe(0);
    });

    test('should calculate modulo with negative dividend', () => {
      expect(modulo(-5, 2)).toBe(-1);
    });

    test('should calculate modulo with negative divisor', () => {
      expect(modulo(5, -2)).toBe(1);
    });

    test('should calculate modulo with both negative', () => {
      expect(modulo(-5, -2)).toBe(-1);
    });

    test('should handle decimal numbers with modulo', () => {
      expect(modulo(5.5, 2)).toBeCloseTo(1.5);
    });

    test('should throw error when modulo by zero', () => {
      expect(() => modulo(10, 0)).toThrow('Cannot perform modulo by zero');
    });

    test('should calculate modulo with small numbers', () => {
      expect(modulo(3, 2)).toBe(1);
    });

    test('should calculate modulo when dividend is smaller than divisor', () => {
      expect(modulo(2, 5)).toBe(2);
    });
  });

  // Power Tests
  describe('Power (Exponentiation)', () => {
    test('should calculate 2 to the power of 3', () => {
      expect(power(2, 3)).toBe(8);
    });

    test('should calculate number to the power of 0', () => {
      expect(power(5, 0)).toBe(1);
    });

    test('should calculate number to the power of 1', () => {
      expect(power(7, 1)).toBe(7);
    });

    test('should calculate negative base with even exponent', () => {
      expect(power(-2, 2)).toBe(4);
    });

    test('should calculate negative base with odd exponent', () => {
      expect(power(-2, 3)).toBe(-8);
    });

    test('should calculate with negative exponent', () => {
      expect(power(2, -2)).toBeCloseTo(0.25);
    });

    test('should calculate with fractional exponent', () => {
      expect(power(4, 0.5)).toBe(2);
    });

    test('should calculate 10 to various powers', () => {
      expect(power(10, 2)).toBe(100);
      expect(power(10, 3)).toBe(1000);
    });

    test('should handle decimal base', () => {
      expect(power(2.5, 2)).toBe(6.25);
    });

    test('should calculate zero to any positive power', () => {
      expect(power(0, 5)).toBe(0);
    });
  });

  // Square Root Tests
  describe('Square Root', () => {
    test('should calculate square root of 16', () => {
      expect(squareRoot(16)).toBe(4);
    });

    test('should calculate square root of perfect squares', () => {
      expect(squareRoot(9)).toBe(3);
      expect(squareRoot(25)).toBe(5);
      expect(squareRoot(100)).toBe(10);
    });

    test('should calculate square root of decimal numbers', () => {
      expect(squareRoot(2.25)).toBe(1.5);
    });

    test('should calculate square root of numbers less than 1', () => {
      expect(squareRoot(0.25)).toBe(0.5);
    });

    test('should calculate square root of zero', () => {
      expect(squareRoot(0)).toBe(0);
    });

    test('should calculate square root of one', () => {
      expect(squareRoot(1)).toBe(1);
    });

    test('should handle square root of non-perfect squares', () => {
      expect(squareRoot(2)).toBeCloseTo(1.41421356);
    });

    test('should throw error when calculating square root of negative number', () => {
      expect(() => squareRoot(-1)).toThrow('Cannot calculate square root of a negative number');
    });

    test('should throw error for various negative numbers', () => {
      expect(() => squareRoot(-4)).toThrow('Cannot calculate square root of a negative number');
      expect(() => squareRoot(-100)).toThrow('Cannot calculate square root of a negative number');
    });

    test('should calculate square root of very large numbers', () => {
      expect(squareRoot(1000000)).toBe(1000);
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
