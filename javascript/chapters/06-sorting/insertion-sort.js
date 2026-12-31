const insertionSort = (arr, from = 0, to = arr.length - 1) => {
    for (let i = from + 1; i <= to; i++) {
        for (let j = i; j > from && arr[j - 1] > arr[j]; j--) {
            [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
        }
    }

    return arr;
}

// Test data (insertionSort sorts the array in place, so each case gets its own array).
// It only runs when this file is run directly, not when it is imported.
if (require.main === module) {
    console.log(insertionSort([5, 2, 9, 1, 7]));          // [ 1, 2, 5, 7, 9 ]  random order
    console.log(insertionSort([1, 2, 3, 4, 5]));          // [ 1, 2, 3, 4, 5 ]  already sorted (best case, no swaps)
    console.log(insertionSort([5, 4, 3, 2, 1]));          // [ 1, 2, 3, 4, 5 ]  reversed (worst case)
    console.log(insertionSort([2, 3, 4, 5, 1]));          // [ 1, 2, 3, 4, 5 ]  smallest at the end (it slides all the way left)
    console.log(insertionSort([3, 1, 3, 2, 1]));          // [ 1, 1, 2, 3, 3 ]  duplicates
    console.log(insertionSort([42]));                     // [ 42 ]             one element
    console.log(insertionSort([]));                       // [ ]                empty
    console.log(insertionSort([9, 8, 7, 6, 5, 4], 1, 4)); // [ 9, 5, 6, 7, 8, 4 ]  only positions 1 to 4
}

module.exports = { insertionSort };
