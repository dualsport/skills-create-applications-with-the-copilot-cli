/**
 * Test script for calculator operations
 * Tests the four basic arithmetic operations with examples from the image
 */

// Define calculator functions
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

// Test cases from the image: 2 + 3, 10 - 4, 45 * 2, 20 / 5
const testCases = [
  { operation: 'Addition', expression: '2 + 3', fn: () => add(2, 3), expected: 5 },
  { operation: 'Subtraction', expression: '10 - 4', fn: () => subtract(10, 4), expected: 6 },
  { operation: 'Multiplication', expression: '45 * 2', fn: () => multiply(45, 2), expected: 90 },
  { operation: 'Division', expression: '20 / 5', fn: () => divide(20, 5), expected: 4 },
];

console.log('========================================');
console.log('  Calculator Function Tests');
console.log('========================================\n');

let passedTests = 0;
let failedTests = 0;

testCases.forEach((test) => {
  try {
    const result = test.fn();
    const passed = result === test.expected;
    
    const status = passed ? '✓ PASS' : '✗ FAIL';
    console.log(`${status} | ${test.operation.padEnd(15)} | ${test.expression.padEnd(10)} = ${result} (expected: ${test.expected})`);
    
    if (passed) {
      passedTests++;
    } else {
      failedTests++;
    }
  } catch (error) {
    console.log(`✗ FAIL | ${test.operation.padEnd(15)} | ${test.expression.padEnd(10)} | Error: ${error.message}`);
    failedTests++;
  }
});

console.log('\n========================================');
console.log(`  Results: ${passedTests} passed, ${failedTests} failed`);
console.log('========================================\n');

// Test edge cases
console.log('Edge Cases:\n');

try {
  const multiAdd = add(2, 3, 5);
  console.log(`✓ Multiple addition: add(2, 3, 5) = ${multiAdd}`);
} catch (error) {
  console.log(`✗ Multiple addition failed: ${error.message}`);
}

try {
  const multiMultiply = multiply(2, 3, 4);
  console.log(`✓ Multiple multiplication: multiply(2, 3, 4) = ${multiMultiply}`);
} catch (error) {
  console.log(`✗ Multiple multiplication failed: ${error.message}`);
}

try {
  divide(10, 0);
  console.log(`✗ Division by zero: Should have thrown an error`);
} catch (error) {
  console.log(`✓ Division by zero: Correctly caught error - "${error.message}"`);
}

console.log();
