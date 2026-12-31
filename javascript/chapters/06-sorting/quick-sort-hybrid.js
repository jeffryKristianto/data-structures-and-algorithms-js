const { insertionSort } = require("./insertion-sort");

const CUTOFF = 7;

const quickSort = (arr, left = 0, right = arr.length - 1) => {
    if (left < right) {
        if (right - left < CUTOFF) {
            insertionSort(arr, left, right);
        } else {
            const pivot = arr[right];

            let p = left;
            for (let j = left; j < right; j++) {
                if (pivot > arr[j]) {
                    [arr[p], arr[j]] = [arr[j], arr[p]];
                    p++;
                }
            }
            [arr[p], arr[right]] = [arr[right], arr[p]];

            quickSort(arr, left, p - 1);
            quickSort(arr, p + 1, right)
        }
    }

    return arr;
}

// Test data (quickSort sorts the array in place, so each case gets its own array).
// It only runs when this file is run directly, not when it is imported.
if (require.main === module) {
    console.log(quickSort([5, 2, 9, 1, 7]));                        // [ 1, 2, 5, 7, 9 ]     random order
    console.log(quickSort([1, 2, 3, 4, 5]));                        // [ 1, 2, 3, 4, 5 ]     already sorted
    console.log(quickSort([5, 4, 3, 2, 1]));                        // [ 1, 2, 3, 4, 5 ]     reversed
    console.log(quickSort([2, 3, 4, 5, 1]));                        // [ 1, 2, 3, 4, 5 ]     smallest at the end
    console.log(quickSort([3, 1, 3, 2, 1]));                        // [ 1, 1, 2, 3, 3 ]     duplicates
    console.log(quickSort([42]));                                   // [ 42 ]                one element
    console.log(quickSort([]));                                     // []                    empty
    console.log(quickSort([34, 12, 22, 9, 4, 60, 56, 14]));         // [ 4, 9, 12, 14, 22, 34, 56, 60 ]  the shell sort trace data
    console.log(quickSort([9, 8, 7, 6, 5, 4], 1, 4));               // [ 9, 5, 6, 7, 8, 4 ]  only positions 1 to 4
}

module.exports = { quickSort };
