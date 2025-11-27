// utility functions relate to basic math operations.
//we started simple on day 1 and will extend this later.

//This part adds 2 numbers
//@param {number} a-First number.
//@param {number} b - Second number
//@returns {number} sum of a and b

export function add (a, b) {
    return a + b; // this returns the simple math of a + b.
}
// addMany(...values)
// Adds any number of values passed into the function.
// The spread operator (...values) collects all arguments into an array.

// This function demonstrates:
// - how to accept a variable number of arguments
// - how to use Array.prototype.reduce() for accumulation

//  * @param {...number} values - Numbers to add.
//  * @returns {number} Sum of all values.

export function addMany(...values) {
    // Array = [1, 2, 3]

    return values.reduce((accumulator, current) => accumulator + current, 0);
    // reduce() iterates through each value:
    // accumulator starts at 0
    // current is each number in the array
}
// safeDivide(numerator, denominator)
// Divides two numbers, but safely handles invalid cases.
// If denominator is 0, undefined, or null, we return null instead of throwing an error or returning Infinity.
// Example:
// safeDivide(10, 2) → 5
// safeDivide(10, 0) → null

// This function demonstrates:
// - defensive programming (checking inputs before running logic)
// - returning different types (number | null)

//  * @param {number} numerator - Numerator.
//  * @param {number} denominator - Denominator.
//  * @returns {number | null} Result of the division or null.

export function safeDivide(numerator, denominator) {
    if (!denominator) {
        return null;
    }

    return numerator / denominator;
}

// factorial(n)
// Computes the factorial of a number using recursion, which is when a function calls itself
// Factorial definition:
// n! = n × (n - 1) × (n - 2) × ... × 1
// Why this example is useful:
// - Demonstrates recursion (function calling itself)
// - Shows how math utilities can be scaled
// - Good example for tree-shaking since only used if imported

//  * @param {number} n - Positive integer.
//  * @returns {number} Factorial of n.

export function factorial(n) {
    if (n <= 1) {   // Base case: factorial of 0 or 1 is always 1.
        return 1;
    }
    // Recursive case: multiply n by factorial of n - 1.
    return n * factorial(n - 1); // This is a recursive call
}
