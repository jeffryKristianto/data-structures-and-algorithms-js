const { bubbleSort } = require("./bubble-sort");

const combSort = (arr, from = 0, to = arr.length - 1) => {
    const SHRINK_FACTOR = 1.3;

    let gap = to - from + 1;
    for (;;) {
        gap = Math.floor(gap / SHRINK_FACTOR);
        if (gap <= 1) {
            return bubbleSort(arr, from, to)
        }

        for (let i = from; i <= to - gap; i++) {
            if (arr[i] > arr[i + gap]) {
                [arr[i], arr[i + gap]] = [arr[i + gap], arr[i]];
            }
        }
    }
}

// Test data (combSort sorts the array in place, so each case gets its own array).
// It only runs when this file is run directly, not when it is imported.
if (require.main === module) {
    console.log(combSort([5, 2, 9, 1, 7]));                        // [ 1, 2, 5, 7, 9 ]     random order
    console.log(combSort([1, 2, 3, 4, 5]));                        // [ 1, 2, 3, 4, 5 ]     already sorted
    console.log(combSort([5, 4, 3, 2, 1]));                        // [ 1, 2, 3, 4, 5 ]     reversed
    console.log(combSort([2, 3, 4, 5, 1]));                        // [ 1, 2, 3, 4, 5 ]     smallest at the end
    console.log(combSort([3, 1, 3, 2, 1]));                        // [ 1, 1, 2, 3, 3 ]     duplicates
    console.log(combSort([2, 1]));                                 // [ 1, 2 ]              two elements
    console.log(combSort([8, 4, 1, 9, 3, 7, 2, 6, 5, 0, 11, 10])); // [ 0, 1, 2, ..., 11 ]  longer array, so the gap shrinks several times
    console.log(combSort([9, 8, 7, 6, 5, 4], 1, 4));               // [ 9, 5, 6, 7, 8, 4 ]  only positions 1 to 4

    // Do NOT try combSort([42]) or combSort([]): with 1 or 0 elements the gap
    // becomes 0 on the first step, never equals 1, and the loop never ends.
}

module.exports = { combSort };