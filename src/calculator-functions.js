/**
 * Calculator Functions Module
 * Exports the four basic arithmetic operations
 */

function add(...numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}

function subtract(a, b) {
  return a - b;
}

function multiply(...numbers) {
  return numbers.reduce((product, num) => product * num, 1);
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}

module.exports = { add, subtract, multiply, divide };
