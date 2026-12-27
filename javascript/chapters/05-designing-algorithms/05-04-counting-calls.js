/*
 * Question 5.4: Counting Calls
 *
 * If you call C(n), the total number of calls needed to calculate the nth
 * Fibonacci number with your recursive implementation, you will see, for
 * example, that C(7) = 41. Can you give a recurrence for C(n) and find
 * an explicit solution for it? Hint: the answer will again involve
 * Fibonacci numbers.
 */

// Your recurrence for C(n):
// C(0) = 0
// C(1) = 1
// C(n) = c(n - 1) + c(n - 2) + 1 for n > 1

// Your explicit solution:
// C(n) = 2 * F(n + 1) - 1, where F is the Fibonacci sequence

// Optional: count the calls with code to check your formula.
let count = 0;
const fibo = (n) => {
    count++;
    if (n === 0) {
        return 0;
    } else if (n === 1) {
        return 1;
    } else {
        return fibo(n - 1) + fibo(n - 2);
    }
};
console.log("fibo(7): " + fibo(7));
console.log("count: " + count);