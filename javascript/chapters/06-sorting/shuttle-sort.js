const shuttleSort = (arr, from = 0, to = arr.length - 1) => {
    let f = from;
    let t = to;

    while (f < t) {
        for (let i = f; i <= t - 1; i++) {
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[1 + i]] = [arr[i + 1], arr[i]];
            }
        }

        t--;

        for (let i = t - 1; i >= f; i--) {
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[1 + i]] = [arr[i + 1], arr[i]];
            }
        }

        f++;
    }

    return arr;
}

// Test data (shuttleSort sorts the array in place, so each case gets its own array).
console.log(shuttleSort([5, 2, 9, 1, 7]));          // [ 1, 2, 5, 7, 9 ]  random order
console.log(shuttleSort([1, 2, 3, 4, 5]));          // [ 1, 2, 3, 4, 5 ]  already sorted
console.log(shuttleSort([5, 4, 3, 2, 1]));          // [ 1, 2, 3, 4, 5 ]  reversed
console.log(shuttleSort([2, 3, 4, 5, 1]));          // [ 1, 2, 3, 4, 5 ]  smallest at the end (the backward pass helps)
console.log(shuttleSort([3, 1, 3, 2, 1]));          // [ 1, 1, 2, 3, 3 ]  duplicates
console.log(shuttleSort([42]));                     // [ 42 ]             one element
console.log(shuttleSort([]));                       // [ ]                empty
console.log(shuttleSort([9, 8, 7, 6, 5, 4], 1, 4)); // [ 9, 5, 6, 7, 8, 4 ]  only positions 1 to 4