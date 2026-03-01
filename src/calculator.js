#!/usr/bin/env node

/**
 * Node.js CLI Calculator App
 * Supports the following basic arithmetic operations:
 * - Addition: Add two or more numbers
 * - Subtraction: Subtract numbers
 * - Multiplication: Multiply numbers
 * - Division: Divide numbers
 */

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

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

function promptUser() {
  console.log('\n--- Calculator Menu ---');
  console.log('1. Addition');
  console.log('2. Subtraction');
  console.log('3. Multiplication');
  console.log('4. Division');
  console.log('5. Exit');

  rl.question('\nSelect an operation (1-5): ', (choice) => {
    switch (choice) {
      case '1':
        rl.question('Enter numbers separated by commas: ', (input) => {
          const numbers = input.split(',').map((n) => parseFloat(n.trim()));
          if (numbers.some(isNaN)) {
            console.log('Invalid input. Please enter valid numbers.');
          } else {
            console.log(`Result: ${add(...numbers)}`);
          }
          promptUser();
        });
        break;

      case '2':
        rl.question('Enter first number: ', (a) => {
          rl.question('Enter second number: ', (b) => {
            const numA = parseFloat(a);
            const numB = parseFloat(b);
            if (isNaN(numA) || isNaN(numB)) {
              console.log('Invalid input. Please enter valid numbers.');
            } else {
              console.log(`Result: ${subtract(numA, numB)}`);
            }
            promptUser();
          });
        });
        break;

      case '3':
        rl.question('Enter numbers separated by commas: ', (input) => {
          const numbers = input.split(',').map((n) => parseFloat(n.trim()));
          if (numbers.some(isNaN)) {
            console.log('Invalid input. Please enter valid numbers.');
          } else {
            console.log(`Result: ${multiply(...numbers)}`);
          }
          promptUser();
        });
        break;

      case '4':
        rl.question('Enter dividend (first number): ', (a) => {
          rl.question('Enter divisor (second number): ', (b) => {
            const numA = parseFloat(a);
            const numB = parseFloat(b);
            if (isNaN(numA) || isNaN(numB)) {
              console.log('Invalid input. Please enter valid numbers.');
            } else {
              try {
                console.log(`Result: ${divide(numA, numB)}`);
              } catch (error) {
                console.log(`Error: ${error.message}`);
              }
            }
            promptUser();
          });
        });
        break;

      case '5':
        console.log('Goodbye!');
        rl.close();
        process.exit(0);
        break;

      default:
        console.log('Invalid option. Please select 1-5.');
        promptUser();
    }
  });
}

console.log('Welcome to the Node.js CLI Calculator!');
promptUser();
