const selectionSort = (arr, from = 0, to = arr.length - 1) => {
    for (let i = from; i < to; i++) {
        let m = i;
        for (let j = i + 1; j <= to; j++) {
            if (arr[m] > arr[j]) {
                m = j;
            }
        }

        if (m !== i) {
            [arr[i], arr[m]] = [arr[m], arr[i]];
        }
    }

    return arr;
};

// Test data (selectionSort sorts the array in place, so each case gets its own array).
console.log(selectionSort([5, 2, 9, 1, 7]));          // [ 1, 2, 5, 7, 9 ]  random order
console.log(selectionSort([1, 2, 3, 4, 5]));          // [ 1, 2, 3, 4, 5 ]  already sorted (no swaps)
console.log(selectionSort([5, 4, 3, 2, 1]));          // [ 1, 2, 3, 4, 5 ]  reversed
console.log(selectionSort([2, 3, 4, 5, 1]));          // [ 1, 2, 3, 4, 5 ]  smallest at the end (one swap brings it to the front)
console.log(selectionSort([3, 1, 3, 2, 1]));          // [ 1, 1, 2, 3, 3 ]  duplicates
console.log(selectionSort([42]));                     // [ 42 ]             one element
console.log(selectionSort([]));                       // [ ]                empty
console.log(selectionSort([9, 8, 7, 6, 5, 4], 1, 4)); // [ 9, 5, 6, 7, 8, 4 ]  only positions 1 to 4