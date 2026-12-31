const countingSort = (arr, from = 0, to = arr.length - 1) => {
    const copy = arr.slice(from, to + 1);
    const minKey = Math.min(...copy);
    const maxKey = Math.max(...copy);

    const count = new Array(maxKey - minKey + 1).fill(0);
    copy.forEach((v) => count[v - minKey]++);

    const place = new Array(maxKey - minKey + 1).fill(0);
    place.forEach((v, i) => {
        place[i] = i === 0 ? from : place[i - 1] + count[i - 1];
    });

    copy.forEach((v) => {
        arr[place[v - minKey]] = v;
        place[v - minKey]++;
    });

    return arr;
};

// Test data (countingSort sorts the array in place, so each case gets its own array).
// It sorts integers and, unlike bitmapSort, duplicates are fine.
// It only runs when this file is run directly, not when it is imported.
if (require.main === module) {
    console.log(countingSort([34, 12, 22, 9, 4, 60, 56, 14]));      // [ 4, 9, 12, 14, 22, 34, 56, 60 ]  the same data as the other sorts
    console.log(countingSort([5, 2, 9, 1, 7]));                     // [ 1, 2, 5, 7, 9 ]     random order
    console.log(countingSort([1, 2, 3, 4, 5]));                     // [ 1, 2, 3, 4, 5 ]     already sorted
    console.log(countingSort([5, 4, 3, 2, 1]));                     // [ 1, 2, 3, 4, 5 ]     reversed
    console.log(countingSort([3, 1, 3, 2, 1]));                     // [ 1, 1, 2, 3, 3 ]     duplicates
    console.log(countingSort([4, 1, 3, 4, 2, 1, 3, 4, 2, 1, 3, 2])); // [ 1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4 ]  many duplicates, small range
    console.log(countingSort([7, 7, 7, 7, 7]));                     // [ 7, 7, 7, 7, 7 ]     all equal (range of 1 slot)
    console.log(countingSort([-3, 8, 0, -10, 5, -3, 8]));           // [ -10, -3, -3, 0, 5, 8, 8 ]  negatives and duplicates (minKey shifts the index)
    console.log(countingSort([1002, 1000, 1004, 1001, 1000]));      // [ 1000, 1000, 1001, 1002, 1004 ]  large values close together: only 5 slots
    console.log(countingSort([42]));                                // [ 42 ]                one element
    console.log(countingSort([9, 8, 7, 6, 5, 4], 1, 4));            // [ 9, 5, 6, 7, 8, 4 ]  only positions 1 to 4

    // The empty array throws (min/max of nothing are Infinity), so it is caught here.
    try {
        console.log(countingSort([]));
    } catch (e) {
        console.log("empty array -> " + e.constructor.name + ": " + e.message);   // RangeError: Invalid array length
    }
}

module.exports = { countingSort };
