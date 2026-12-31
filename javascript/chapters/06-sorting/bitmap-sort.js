const bitmapSort = (arr, from = 0, to = arr.length - 1) => {
    const copy = arr.slice(from, to + 1);
    const minKey = Math.min(...copy);
    const maxKey = Math.max(...copy);

    const bitmap = new Array(maxKey - minKey + 1).fill(false);
    copy.forEach((v) => {
        if (bitmap[v - minKey]) {
            throw new Error("Cannot sort... duplicate values");
        } else {
            bitmap[v - minKey] = true;
        }
    });

    let k = from;
    bitmap.forEach((v, i) => {
        if (v) {
            arr[k] = i + minKey;
            k++;
        }
    });

    return arr;
};

// Test data (bitmapSort sorts the array in place, so each case gets its own array).
// It only works on distinct integers: a duplicate throws, and so does an empty range.
// It only runs when this file is run directly, not when it is imported.
if (require.main === module) {
    console.log(bitmapSort([34, 12, 22, 9, 4, 60, 56, 14]));        // [ 4, 9, 12, 14, 22, 34, 56, 60 ]  the same data as the other sorts
    console.log(bitmapSort([5, 2, 9, 1, 7]));                       // [ 1, 2, 5, 7, 9 ]     random order
    console.log(bitmapSort([1, 2, 3, 4, 5]));                       // [ 1, 2, 3, 4, 5 ]     already sorted
    console.log(bitmapSort([5, 4, 3, 2, 1]));                       // [ 1, 2, 3, 4, 5 ]     reversed
    console.log(bitmapSort([-3, 8, 0, -10, 5]));                    // [ -10, -3, 0, 5, 8 ]  negative numbers (minKey shifts the index)
    console.log(bitmapSort([1002, 1000, 1004, 1001]));              // [ 1000, 1001, 1002, 1004 ]  large values close together: the bitmap has only 5 slots
    console.log(bitmapSort([42]));                                  // [ 42 ]                one element
    console.log(bitmapSort([9, 8, 7, 6, 5, 4], 1, 4));              // [ 9, 5, 6, 7, 8, 4 ]  only positions 1 to 4

    // Cases that throw an error (each one is caught so the demo keeps running).
    const attempt = (label, fn) => {
        try {
            console.log(fn());
        } catch (e) {
            console.log(label + " -> " + e.constructor.name + ": " + e.message);
        }
    };
    attempt("duplicates", () => bitmapSort([3, 1, 3, 2]));         // Error: Cannot sort... duplicate values
    attempt("empty array", () => bitmapSort([]));                   // RangeError: Invalid array length (min/max of nothing are Infinity)
}

module.exports = { bitmapSort };
