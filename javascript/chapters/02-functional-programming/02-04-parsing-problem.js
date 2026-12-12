/*
 * Question 2.4: Parsing problem
 *
 * If you attempt to do ["1", "2", "4", "8", "16", "32"].map(parseInt), a
 * weird [1, NaN, NaN, NaN, 1, 17] result is produced; can you explain why?
 * Hint: check what parameters are passed by map() to your function.
 *
 */

console.log(["1", "2", "4", "8", "16", "32"].map(parseInt));
console.log();

// Try it yourself: log what map() passes to the callback.
["1", "2", "4"].map((...args) => console.log(args));

console.log(parseInt("10"));       // 10
console.log(parseInt("10", 2));    // 2
console.log(parseInt("10", 16));   // 16
console.log();


// Your explanation:
// map() calls parseInt(element, index, array). parseInt reads the index
// as the radix and ignores the array.
console.log(parseInt("1", 0, ["1", "2", "4", "8", "16", "32"]));  // radix 0 means "use the default" (10 here), so the result is 1.
console.log(parseInt("2", 1, ["1", "2", "4", "8", "16", "32"]));  // NaN, radix 1 is not allowed, so no digit is checked.
console.log(parseInt("4", 2, ["1", "2", "4", "8", "16", "32"]));  // NaN, number 4 is not valid number under radix 2 which is binary (0, 1) 
console.log(parseInt("8", 3, ["1", "2", "4", "8", "16", "32"]));  // NaN, number 8 is not valid number under radix 3 (0, 1, 2)
console.log(parseInt("16", 4, ["1", "2", "4", "8", "16", "32"])); // 1 is valid radix 4 but 6 is not. parsing stops at 6, so only "1" is read and the result is 1.
console.log(parseInt("32", 5, ["1", "2", "4", "8", "16", "32"])); // 17 which comes from 3x5^1 + 2x5^0. number 32 valid number under radix 5 (0, 1, 2, 3, 4)

