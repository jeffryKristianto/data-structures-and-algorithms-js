const shellSort = (arr, from = 0, to = arr.length - 1) => {
    const gaps = [1];
    while (gaps[0] < (to - from) / 3) {
        gaps.unshift(gaps[0] * 3 + 1);
    }

    gaps.forEach((gap) => {
        for (let i = from + gap; i <= to; i++) {
            const temp = arr[i];
            let j;

            for (j = i; j >= from + gap && arr[j - gap] > temp; j -= gap) {
                arr[j] = arr[j - gap];
            }
            arr[j] = temp;
        }
    });

    return arr;
}

// Test data (shellSort sorts the array in place, so each case gets its own array).
// It only runs when this file is run directly, not when it is imported.
if (require.main === module) {
    console.log(shellSort([5, 2, 9, 1, 7]));                        // [ 1, 2, 5, 7, 9 ]     random order
    console.log(shellSort([1, 2, 3, 4, 5]));                        // [ 1, 2, 3, 4, 5 ]     already sorted
    console.log(shellSort([5, 4, 3, 2, 1]));                        // [ 1, 2, 3, 4, 5 ]     reversed
    console.log(shellSort([2, 3, 4, 5, 1]));                        // [ 1, 2, 3, 4, 5 ]     smallest at the end
    console.log(shellSort([3, 1, 3, 2, 1]));                        // [ 1, 1, 2, 3, 3 ]     duplicates
    console.log(shellSort([42]));                                   // [ 42 ]                one element
    console.log(shellSort([]));                                     // []                    empty
    console.log(shellSort([8, 4, 1, 9, 3, 7, 2, 6, 5, 0, 11, 10])); // [ 0, 1, 2, ..., 11 ]  longer array, so gaps 4 then 1
    console.log(shellSort([9, 8, 7, 6, 5, 4], 1, 4));               // [ 9, 5, 6, 7, 8, 4 ]  only positions 1 to 4
}

module.exports = { shellSort };
