const mergeSort = (arr, left = 0, right = arr.length - 1) => {
    if (right > left) {
        const split = Math.floor((left + right) / 2);

        const arrL = mergeSort(arr.slice(left, split + 1));
        const arrR = mergeSort(arr.slice(split + 1, right + 1));

        let ll = 0;
        let rr = 0;
        for (let i = left; i <= right; i++) {
            if (ll !== arrL.length && (rr === arrR.length || arrL[ll] <= arrR[rr])) {
                arr[i] = arrL[ll];
                ll++;
            } else {
                arr[i] = arrR[rr];
                rr++;
            }
        }
    }

    return arr;
};

// Test data (mergeSort sorts the given array in place and also returns it).
// It only runs when this file is run directly, not when it is imported.
if (require.main === module) {
    console.log(mergeSort([34, 12, 22, 9, 4, 60, 56, 14]));         // [ 4, 9, 12, 14, 22, 34, 56, 60 ]  book Figure 6-10
    console.log(mergeSort([5, 2, 9, 1, 7]));                        // [ 1, 2, 5, 7, 9 ]     random order, odd length
    console.log(mergeSort([1, 2, 3, 4, 5]));                        // [ 1, 2, 3, 4, 5 ]     already sorted
    console.log(mergeSort([5, 4, 3, 2, 1]));                        // [ 1, 2, 3, 4, 5 ]     reversed
    console.log(mergeSort([3, 1, 3, 2, 1]));                        // [ 1, 1, 2, 3, 3 ]     duplicates
    console.log(mergeSort([42]));                                   // [ 42 ]                one element
    console.log(mergeSort([]));                                     // []                    empty
    console.log(mergeSort([9, 8, 7, 6, 5, 4], 1, 4));               // [ 9, 5, 6, 7, 8, 4 ]  only positions 1 to 4
}

module.exports = { mergeSort };
