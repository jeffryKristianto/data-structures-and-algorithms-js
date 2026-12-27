const insertionSortOptimized = (arr, from = 0, to = arr.length - 1) => {
    for (let i = from + 1; i <= to; i++) {
        const temp = arr[i];
        let j;

        for (j = i; j >= from + 1 && arr[j - 1] > temp; j -= 1) {
            arr[j] = arr[j - 1];
        }
        arr[j] = temp;
    }

    return arr;
};

// Test data (insertionSortOptimized sorts the array in place, so each case gets its own array).
console.log(insertionSortOptimized([5, 2, 9, 1, 7]));          // [ 1, 2, 5, 7, 9 ]  random order
console.log(insertionSortOptimized([1, 2, 3, 4, 5]));          // [ 1, 2, 3, 4, 5 ]  already sorted (best case, no swaps)
console.log(insertionSortOptimized([5, 4, 3, 2, 1]));          // [ 1, 2, 3, 4, 5 ]  reversed (worst case)
console.log(insertionSortOptimized([2, 3, 4, 5, 1]));          // [ 1, 2, 3, 4, 5 ]  smallest at the end (it slides all the way left)
console.log(insertionSortOptimized([3, 1, 3, 2, 1]));          // [ 1, 1, 2, 3, 3 ]  duplicates
console.log(insertionSortOptimized([42]));                     // [ 42 ]             one element
console.log(insertionSortOptimized([]));                       // [ ]                empty
console.log(insertionSortOptimized([9, 8, 7, 6, 5, 4], 1, 4)); // [ 9, 5, 6, 7, 8, 4 ]  only positions 1 to 4