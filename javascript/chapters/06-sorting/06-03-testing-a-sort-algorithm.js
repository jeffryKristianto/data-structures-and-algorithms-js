/*
 * Question 6.3: Testing a Sort Algorithm
 *
 * Imagine you're trying out a new sorting algorithm of your own. How
 * would you test that it actually sorted correctly?
 */

// Your solution:
/*
    Iterate over the array and check that every element is not greater than
    the element after it. The last element is not checked, because there is
    no element after it.
*/

/*
    Review: two things are missing.

    1. Use "not greater than" (<=), not "less than" (<). Sorted data can
       contain duplicates, and [1, 2, 2, 3] is sorted correctly. The test
       fails only when an element is GREATER than the next one.

    2. Being in order is not enough. A broken sort can return [1, 1, 1] or
       [] for [3, 1, 2]: both are in order, and both are wrong. The result
       must also be a rearrangement of the input (the same values, the same
       number of each one).

    Full answer: check that each element is not greater than the next one,
    and check that the result is a rearrangement of the input. Run both
    checks on edge cases and on many random inputs.
*/

const { bubbleSort } = require("./bubble-sort");
const { insertionSort } = require("./insertion-sort");
const { shellSort } = require("./shell-sort");
const { combSort } = require("./comb-sort");
const { quickSort } = require("./quick-sort");
const { quickSort: quickSortHybrid } = require("./quick-sort-hybrid");
const { dualPivot } = require("./dual-pivot");
const { mergeSort } = require("./merge-sort");
const { bitmapSort } = require("./bitmap-sort");
const { countingSort } = require("./counting-sort");

// Check 1 (your answer, with <=): every element is not greater than the
// next one. Only positions from..to are checked.
const isSorted = (arr, from = 0, to = arr.length - 1) => {
    for (let i = from; i < to; i++) {
        if (arr[i] > arr[i + 1]) {
            return false;
        }
    }
    return true;
};

// Check 2 (review): the result has the same values, the same number of
// each one. Count each value in the input, and subtract what the output has.
const isPermutation = (before, after) => {
    if (before.length !== after.length) {
        return false;
    }

    const counts = new Map();
    before.forEach((v) => counts.set(v, (counts.get(v) || 0) + 1));
    for (const v of after) {
        if (!counts.get(v)) {
            return false;
        }
        counts.set(v, counts.get(v) - 1);
    }

    return true;
};

// Tests one array with both checks, plus: positions outside from..to must not change.
const check = (sort, input, from = 0, to = input.length - 1) => {
    const arr = [...input];
    sort(arr, from, to);

    const outsideUnchanged = arr.every((v, i) => (i >= from && i <= to) || v === input[i]);
    return (
        isSorted(arr, from, to) &&
        isPermutation(input.slice(from, to + 1), arr.slice(from, to + 1)) &&
        outsideUnchanged
    );
};

const randomArray = (n, { distinct = false } = {}) => {
    if (distinct) {
        const values = new Set();
        while (values.size < n) {
            values.add(Math.floor(Math.random() * 1000) - 500);
        }
        return [...values].sort(() => Math.random() - 0.5);
    }
    return Array.from({ length: n }, () => Math.floor(Math.random() * 40) - 20);
};

// Runs the edge cases and many random inputs on one sort; returns the failures.
const testSort = (name, sort, { distinct = false, allowEmpty = true } = {}) => {
    const failures = [];

    const edgeCases = distinct
        ? [[42], [1, 2, 3, 4, 5], [5, 4, 3, 2, 1], [34, 12, 22, 9, 4, 60, 56, 14], [-3, 8, 0, -10, 5]]
        : [[42], [1, 2, 3, 4, 5], [5, 4, 3, 2, 1], [3, 1, 3, 2, 1], [7, 7, 7, 7, 7], [-3, 8, 0, -10, 5, -3]];
    if (allowEmpty) {
        edgeCases.unshift([]);
    }
    edgeCases.forEach((input) => {
        if (!check(sort, input)) {
            failures.push(JSON.stringify(input));
        }
    });

    for (let t = 0; t < 2000; t++) {
        const input = randomArray(1 + Math.floor(Math.random() * 40), { distinct });
        if (!check(sort, input)) {
            failures.push(JSON.stringify(input));
        }

        // A random range inside the array.
        const from = Math.floor(Math.random() * input.length);
        const to = from + Math.floor(Math.random() * (input.length - from));
        if (!check(sort, input, from, to)) {
            failures.push(JSON.stringify(input) + " range " + from + ".." + to);
        }
    }

    console.log(`${name.padEnd(20)} ${failures.length === 0 ? "OK" : "FAILED: " + failures.slice(0, 2).join("  ")}`);
    return failures;
};

testSort("bubbleSort", bubbleSort);
testSort("insertionSort", insertionSort);
testSort("shellSort", shellSort);
testSort("combSort", combSort);
testSort("quickSort", quickSort);
testSort("quickSort (hybrid)", quickSortHybrid);
testSort("dualPivot", dualPivot);
testSort("mergeSort", mergeSort);
testSort("countingSort", countingSort, { allowEmpty: false });   // [] makes Math.min/Math.max fail
testSort("bitmapSort", bitmapSort, { distinct: true, allowEmpty: false });   // distinct values only

// The checks must also catch broken sorts. Each of these returns an array
// that is in order, but is not a correct sort.
console.log();
const brokenLosesValues = (arr) => {
    const smallest = Math.min(...arr);
    arr.fill(smallest);                 // [3, 1, 2] -> [1, 1, 1]
    return arr;
};
const brokenDropsElements = (arr) => {
    arr.length = 0;                     // [3, 1, 2] -> []
    return arr;
};
const brokenNeverSorts = (arr) => arr;  // returns the array as it is

// With only the order check, the first two would pass:
console.log("order check only, loses values:   ", isSorted([1, 1, 1]));      // true   (but wrong)
console.log("order check only, drops elements: ", isSorted([]));             // true   (but wrong)
console.log("both checks, loses values:        ", check(brokenLosesValues, [3, 1, 2]));   // false
console.log("both checks, drops elements:      ", check(brokenDropsElements, [3, 1, 2])); // false
console.log("both checks, never sorts:         ", check(brokenNeverSorts, [3, 1, 2]));    // false

// A strict "<" check fails on a correct sort with duplicates.
const isSortedStrict = (arr) => arr.every((v, i) => i === arr.length - 1 || v < arr[i + 1]);
console.log("strict < on [1, 2, 2, 3]:         ", isSortedStrict([1, 2, 2, 3])); // false (wrong: it is sorted)
console.log("<= on [1, 2, 2, 3]:               ", isSorted([1, 2, 2, 3]));       // true

/*
    Other tests, if the algorithm claims them (not run here):
    - Stability: sort records with equal keys, and check that equal keys
      keep their original order.
    - Speed: time it on a large array (and on sorted and reversed input).
*/
