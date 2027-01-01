/*
 * Question 6.7: Bubble Swap Checking
 *
 * Add a test to bubble sort after each pass through the array to exit
 * earlier if no swaps were detected. This test will speed things up if
 * you deal with arrays that were practically in order and just a few
 * swap passes get everything in its place.
 */

// Your solution:
/*
    Add a flag that says whether the pass made a swap. Reset it to false at
    the start of every pass. When a pass ends with the flag still false, no
    two neighbours were out of order, so the array is sorted and the
    function can return at once.
*/

// Counts the comparisons, so the versions can be compared (see the end).
const stats = { comparisons: 0 };

// The original bubble sort: always makes all the passes.
const bubbleSort = (arr, from = 0, to = arr.length - 1) => {
    for (let j = to; j > from; j--) {
        for (let i = from; i < j; i++) {
            stats.comparisons++;
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
            }
        }
    }

    return arr;
};

// Your answer: a flag, reset at the start of every pass, and the test
// after the inner loop.
const optimizedBubbleSort = (arr, from = 0, to = arr.length - 1) => {
    for (let j = to; j > from; j--) {
        let swapped = false;                  // reset on every pass

        for (let i = from; i < j; i++) {
            stats.comparisons++;
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                swapped = true;
            }
        }

        if (!swapped) {                       // no swaps: the array is sorted
            return arr;
        }
    }

    return arr;                               // the last pass did swap
};

/*
    Review: the answer is correct.

    - The flag must be reset at the START of every pass (let swapped = false
      inside the outer loop). Declared outside the loop, it would stay true
      after the first swap, and the test would never fire.
    - The test goes after the inner loop, and the final "return arr" is
      still needed, for when the last pass does swap.
    - "swapped" is the usual name for the flag ("swap" reads like an action).
    - It keeps the from and to range, so it replaces the original function.

    What it saves (see the counts at the end): a sorted array needs one
    pass, and an almost sorted array needs two (one to fix it, one to find
    nothing to swap). But it helps only when the out-of-place values move UP.
    Bubble sort moves a big value up fast (it can travel the whole array in
    one pass), but a small value moves down only ONE place per pass. If the
    smallest value is at the end, it needs n - 1 passes, and every one of
    them has a swap, so the test never fires.
*/

// A further improvement (review): remember the index of the LAST swap
// instead of a yes/no flag. Everything after that index is already in its
// final place, so the next pass can stop there. This can skip more than one
// pass at a time, and no swaps at all means the last swap is "none".
const lastSwapBubbleSort = (arr, from = 0, to = arr.length - 1) => {
    let end = to;

    while (end > from) {
        let lastSwap = from;                  // no swap: the loop ends

        for (let i = from; i < end; i++) {
            stats.comparisons++;
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                lastSwap = i;                 // arr[i + 1..] is now in its final place
            }
        }

        end = lastSwap;
    }

    return arr;
};

// ---- Demo ----

console.log(optimizedBubbleSort([5, 2, 9, 1, 7]));           // [ 1, 2, 5, 7, 9 ]  random order
console.log(optimizedBubbleSort([1, 2, 3, 4, 5]));           // [ 1, 2, 3, 4, 5 ]  already sorted (one pass)
console.log(optimizedBubbleSort([5, 4, 3, 2, 1]));           // [ 1, 2, 3, 4, 5 ]  reversed
console.log(optimizedBubbleSort([3, 1, 3, 2, 1]));           // [ 1, 1, 2, 3, 3 ]  duplicates
console.log(optimizedBubbleSort([34, 12, 22, 9, 4, 60, 56, 14]));   // [ 4, 9, 12, 14, 22, 34, 56, 60 ]
console.log(optimizedBubbleSort([42]));                      // [ 42 ]
console.log(optimizedBubbleSort([]));                        // []
console.log(optimizedBubbleSort([9, 8, 7, 6, 5, 4], 1, 4));  // [ 9, 5, 6, 7, 8, 4 ]  only positions 1 to 4

// All three versions must give the same result as the built-in sort.
let wrong = 0;
for (let t = 0; t < 3000; t++) {
    const input = Array.from({ length: Math.floor(Math.random() * 25) }, () => Math.floor(Math.random() * 20) - 10);
    const expected = JSON.stringify([...input].sort((a, b) => a - b));
    for (const sort of [bubbleSort, optimizedBubbleSort, lastSwapBubbleSort]) {
        if (JSON.stringify(sort([...input])) !== expected) {
            wrong++;
        }
    }
}
console.log("random tests, wrong results:", wrong);          // 0

// Comparisons for 1,000 elements.
const n = 1000;
const sorted = Array.from({ length: n }, (_, i) => i);
const nearlySorted = [...sorted];
[nearlySorted[10], nearlySorted[11]] = [nearlySorted[11], nearlySorted[10]];
const biggestAtStart = [n - 1, ...sorted.slice(0, n - 1)];
const smallestAtEnd = [...sorted.slice(1), 0];
const reversed = [...sorted].reverse();
const random = Array.from({ length: n }, () => Math.random());

const inputs = {
    "already sorted": sorted,
    "two neighbours swapped": nearlySorted,
    "biggest value at the start": biggestAtStart,
    "smallest value at the end": smallestAtEnd,
    "reversed": reversed,
    "random order": random,
};

console.log();
console.log("comparisons".padEnd(28), "original".padStart(9), "your flag".padStart(10), "last swap".padStart(10));
for (const [label, input] of Object.entries(inputs)) {
    const row = [bubbleSort, optimizedBubbleSort, lastSwapBubbleSort].map((sort) => {
        stats.comparisons = 0;
        sort([...input]);
        return stats.comparisons;
    });
    console.log(label.padEnd(28), ...row.map((c, i) => String(c).padStart([9, 10, 10][i])));
}

/*
    Example output (the "random order" row changes on every run, because the
    array is random: the savings are small, often around 1,000 or fewer
    comparisons out of 499,500, and can even be none):

    comparisons                   original  your flag  last swap
    already sorted                  499500        999        999
    two neighbours swapped          499500       1997       1009
    biggest value at the start      499500       1997       1997
    smallest value at the end       499500     499500     499500
    reversed                        499500     499500     499500
    random order                    499500     499035     495663

    "Two neighbours swapped" shows the difference between the two ideas: the
    flag needs a second pass to see that nothing moves (999 + 998), while the
    last-swap index already knows after the first pass that only positions
    10 and 11 were involved, so the second pass is very short.
*/
