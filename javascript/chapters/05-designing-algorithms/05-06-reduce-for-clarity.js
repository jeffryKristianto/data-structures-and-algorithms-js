/*
 * Question 5.6: Reduce for Clarity
 *
 * The totalWidth3(...) function (in the section "Summing Ranges by
 * Precomputing with Bottom-Up DP" on page 81) used a common loop to
 * generate the partial array. Can you do the same using .reduce(...)
 * instead?
 */

// The book's version:
const arr = [7, 2, 5, 3, 6];

const totalWidth3 = ((tab) => {
    const partial = [0];
    tab.forEach((v, i) => {
        partial[i + 1] = partial[i] + v;
    });
    return (from, to) => partial[to + 1] - partial[from];
})(arr);

console.log(totalWidth3(0, 4)); // 23
console.log(totalWidth3(1, 3)); // 10

// Your version using .reduce(...):
