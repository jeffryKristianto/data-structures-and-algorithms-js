/*
 * Question 2.8: What does it do?
 *
 * Explain what the following code produces and why: 
 * ["James Bond", 0, 0, 7].map(Boolean)
 */

console.log(["James Bond", 0, 0, 7].map(Boolean));

// Your prediction:
// [true, false, false, true]
// Your explanation:
// map passes (element, index, array), but Boolean uses only the first.
// Each element becomes true if truthy and false if falsy.
// Falsy: false, 0, -0, 0n, "", null, undefined, NaN. All else is truthy.
