const bubbleSort = (arr, from = 0, to = arr.length - 1) => {
    for (let j = to; j > from; j--) {
        for (let i = from; i < j; i++) {
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[1 + i]] = [arr[i + 1], arr[i]];
            }
        }
    }

    return arr;
}

// Test data (bubbleSort sorts the array in place, so each case gets its own copy).
// It only runs when this file is run directly, not when it is imported.
if (require.main === module) {
    console.log(bubbleSort([5, 2, 9, 1, 7]));         // [ 1, 2, 5, 7, 9 ]  random order
    console.log(bubbleSort([1, 2, 3, 4, 5]));         // [ 1, 2, 3, 4, 5 ]  already sorted
    console.log(bubbleSort([5, 4, 3, 2, 1]));         // [ 1, 2, 3, 4, 5 ]  reversed (worst case)
    console.log(bubbleSort([3, 1, 3, 2, 1]));         // [ 1, 1, 2, 3, 3 ]  duplicates
    console.log(bubbleSort([42]));                    // [ 42 ]             one element
    console.log(bubbleSort([]));                      // [ ]                empty
    console.log(bubbleSort([9, 8, 7, 6, 5, 4], 1, 4)); // [ 9, 5, 6, 7, 8, 4 ]  only positions 1 to 4
}

module.exports = { bubbleSort };