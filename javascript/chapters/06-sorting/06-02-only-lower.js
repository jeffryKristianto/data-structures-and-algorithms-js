/*
 * Question 6.2: Only Lower
 *
 * Suppose you had a boolean function lower(a,b) that returns true if a
 * is lower in sorting order than b and false otherwise. How can you use
 * it to decide whether a is higher in sorting order than b? And how can
 * you use it to see whether both keys are equal in order?
 */

// Your solution:
/*
    To decide that a is higher in sorting order than b, call
    !lower(a, b) && lower(b, a).
    To decide that both keys are equal in order, call
    !lower(a, b) && !lower(b, a).
*/

// The function we are given: true only if a is strictly lower than b.
const lower = (a, b) => a < b;

// Part 1 (your answer): a is higher than b.
// It is correct, but the first check is redundant: with a strict lower(),
// lower(b, a) is already false when a equals b. The check is a safety net
// that keeps the answer right even if lower() were non-strict.
const higher = (a, b) => !lower(a, b) && lower(b, a);

// Part 1, simplest form (review): swap the arguments.
// "b is lower than a" is the same thing as "a is higher than b".
const higherSimple = (a, b) => lower(b, a);

// Part 2 (your answer): the keys are equal when neither is lower.
const equal = (a, b) => !lower(a, b) && !lower(b, a);

// The other comparisons follow from the same two calls (review).
const lowerOrEqual = (a, b) => !lower(b, a);      // a <= b
const higherOrEqual = (a, b) => !lower(a, b);     // a >= b

// Every case: a lower than b, a higher than b, a equal to b.
const pairs = [[1, 2], [2, 1], [2, 2]];
console.log("a  b   lower(a,b) lower(b,a) higher higherSimple equal <=    >=");
for (const [a, b] of pairs) {
    console.log(
        `${a}  ${b}   ${String(lower(a, b)).padEnd(10)} ${String(lower(b, a)).padEnd(10)} ` +
        `${String(higher(a, b)).padEnd(6)} ${String(higherSimple(a, b)).padEnd(12)} ` +
        `${String(equal(a, b)).padEnd(5)} ${String(lowerOrEqual(a, b)).padEnd(5)} ${higherOrEqual(a, b)}`
    );
}
/*
    a  b   lower(a,b) lower(b,a) higher higherSimple equal <=    >=
    1  2   true       false      false  false        false true   false   (a is lower)
    2  1   false      true       true   true         false false  true    (a is higher)
    2  2   false      false      false  false        true  true   true    (a equals b)

    The case where lower(a, b) and lower(b, a) are both true never happens
    for a strict lower().
*/

// Why the redundant check can matter: a non-strict lower() (a <= b).
const lowerNonStrict = (a, b) => a <= b;

const higherNonStrict = (a, b) => !lowerNonStrict(a, b) && lowerNonStrict(b, a);
const higherSimpleNonStrict = (a, b) => lowerNonStrict(b, a);
const equalNonStrict = (a, b) => !lowerNonStrict(a, b) && !lowerNonStrict(b, a);

console.log(higherNonStrict(2, 2));        // false  correct: your version still works
console.log(higherSimpleNonStrict(2, 2));  // true   wrong: equal keys look "higher"
console.log(equalNonStrict(2, 2));         // false  wrong: both calls are true for equal keys
// With a non-strict lower(), equality would be lower(a, b) && lower(b, a).
