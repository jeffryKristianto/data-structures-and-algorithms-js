/*
 * Question 2.1: Pure or impure?
 *
 * This function reads a global constant. Is it pure or impure?
 * Explain why.
 */

const PI = 3.14159265358979;
const circumference = (r) => 2 * PI * r;

console.log(circumference(1));
console.log(circumference(10));

/*
 * Formally impure: it uses PI, which is not one of its arguments.
 * In practice it behaves purely, since PI is a const and the same r
 * always gives the same result. Using Math.PI would avoid the question.
 */
