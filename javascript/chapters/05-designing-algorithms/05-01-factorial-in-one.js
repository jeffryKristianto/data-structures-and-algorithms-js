/*
 * Question 5.1: Factorial in One
 *
 * The code for factorial() is totally correct, but it's seven lines long!
 * Not that it matters (having a long correct function is better than a
 * short incorrect one), but can you write it in a more compact way?
 */

// The book's version (seven lines):
const factorial = (n) => {
    if (n === 0) {
        return 1;
    } else {
        return n * factorial(n - 1);
    }
};

console.log(factorial(0));
console.log(factorial(5));
console.log(factorial(10));

// Your more compact version:
const factorialCompact = (n) => (n === 0) ? 1 : n * factorialCompact(n - 1);

console.log(factorialCompact(0));
console.log(factorialCompact(5));
console.log(factorialCompact(10));