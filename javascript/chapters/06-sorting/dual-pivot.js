const { insertionSort } = require("./insertion-sort");
const CUTOFF = 7;

const dualPivot = (arr, left = 0, right = arr.length - 1) => {
    if (left < right) {
        if (right - left < CUTOFF) {
            insertionSort(arr, left, right);
        } else {
            if (arr[left] > arr[right]) {
                [arr[left], arr[right]] = [arr[right], arr[left]];
            }
            const pivotLeft = arr[left];
            const pivotRight = arr[right];

            let ll = left + 1;
            let rr = right - 1;
            for (let mm = ll; mm <= rr; mm++) {
                if (pivotLeft > arr[mm]) {
                    [arr[mm], arr[ll]] = [arr[ll], arr[mm]];
                    ll++;
                } else if (arr[mm] > pivotRight) {
                    while (arr[rr] > pivotRight && mm < rr) {
                        rr--;
                    }
                    [arr[mm], arr[rr]] = [arr[rr], arr[mm]];
                    rr--;

                    if (pivotLeft > arr[mm]) {
                        [arr[mm], arr[ll]] = [arr[ll], arr[mm]];
                        ll++;
                    }
                }
            }
            ll--;
            rr++;
            [arr[left], arr[ll]] = [arr[ll], arr[left]];
            [arr[right], arr[rr]] = [arr[rr], arr[right]];

            dualPivot(arr, left, ll - 1);
            dualPivot(arr, ll + 1, rr - 1);
            dualPivot(arr, rr + 1, right);
        }
    }

    return arr;
};

// Test data (dualPivot sorts the array in place, so each case gets its own array).
// With CUTOFF = 7, a range of 7 or fewer elements goes straight to insertionSort,
// so most cases below have 8 or more elements to make the two-pivot split run.
// It only runs when this file is run directly, not when it is imported.
if (require.main === module) {
    console.log(dualPivot([34, 12, 22, 9, 4, 60, 56, 14]));                  // [ 4, 9, 12, 14, 22, 34, 56, 60 ]  book Figure 6-9
    console.log(dualPivot([5, 2, 9, 1, 7, 3, 8, 4, 6, 0, 11, 10]));          // [ 0, 1, 2, ..., 11 ]              12 elements, random order
    console.log(dualPivot([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));                 // [ 1, 2, ..., 10 ]                 already sorted
    console.log(dualPivot([10, 9, 8, 7, 6, 5, 4, 3, 2, 1]));                 // [ 1, 2, ..., 10 ]                 reversed
    console.log(dualPivot([4, 1, 3, 4, 2, 1, 3, 4, 2, 1, 3, 2]));            // [ 1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4 ]  many duplicates
    console.log(dualPivot([7, 7, 7, 7, 7, 7, 7, 7, 7]));                     // [ 7, 7, 7, 7, 7, 7, 7, 7, 7 ]     all equal
    console.log(dualPivot([5, 2, 9, 1, 7]));                                 // [ 1, 2, 5, 7, 9 ]                 small: only insertionSort runs
    console.log(dualPivot([42]));                                            // [ 42 ]                            one element
    console.log(dualPivot([]));                                              // []                                empty
    console.log(dualPivot([9, 8, 7, 6, 5, 4, 3, 2, 1, 0], 1, 8));            // [ 9, 1, 2, ..., 8, 0 ]            only positions 1 to 8
}

module.exports = { dualPivot };
