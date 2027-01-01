/*
 * Question 6.6: Sinking Sort
 *
 * This is a variant of bubble sort. Instead of starting at the bottom of
 * the array and making higher values bubble to the top, sinking sort
 * starts at the top of the array and makes smaller values sink to the
 * bottom. In terms of performance, it's the same as bubble sort, but it
 * may be used if you want to find only the k lowest elements of the
 * array, as you'll see in Chapter 7. Can you implement sinking sort?
 */

// Your solution:

/*
    Bubble sort: each pass starts at the bottom (index from) and moves up.
    It compares neighbours and swaps them when they are out of order, so the
    biggest remaining value bubbles up to the top (the end of the range).

    Sinking sort is the mirror image: each pass starts at the top (index to)
    and moves down. It compares neighbours and swaps them when they are out
    of order, so the smallest remaining value sinks to the bottom (the start
    of the range).

        bubble sort, pass j:  i goes  from -> j - 1,   arr[i] > arr[i + 1]
                              the biggest value of from..j goes to index j
        sinking sort, pass j: i goes  to -> j + 1,     arr[i - 1] > arr[i]
                              the smallest value of j..to goes to index j

    After pass j, index j holds its final value, so the next pass can stop
    one position higher (i > j + 1 on the next pass).
*/
const sinkingSort = (arr, from = 0, to = arr.length - 1) => {
    for (let j = from; j < to; j++) {
        for (let i = to; i > j; i--) {
            if (arr[i - 1] > arr[i]) {
                [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
            }
        }
    }

    return arr;
};

/*
    Why it is useful (Chapter 7): after k passes the k lowest values are
    already at the bottom, in order, so you can stop. Finding the k lowest
    elements costs O(k * n) instead of sorting everything.
*/
const kLowest = (arr, k, from = 0, to = arr.length - 1) => {
    const last = Math.min(from + k, to);        // k passes at most
    for (let j = from; j < last; j++) {
        for (let i = to; i > j; i--) {
            if (arr[i - 1] > arr[i]) {
                [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
            }
        }
    }

    return arr.slice(from, from + k);
};

console.log(sinkingSort([5, 2, 9, 1, 7]));                       // [ 1, 2, 5, 7, 9 ]  random order
console.log(sinkingSort([1, 2, 3, 4, 5]));                       // [ 1, 2, 3, 4, 5 ]  already sorted
console.log(sinkingSort([5, 4, 3, 2, 1]));                       // [ 1, 2, 3, 4, 5 ]  reversed
console.log(sinkingSort([3, 1, 3, 2, 1]));                       // [ 1, 1, 2, 3, 3 ]  duplicates
console.log(sinkingSort([34, 12, 22, 9, 4, 60, 56, 14]));        // [ 4, 9, 12, 14, 22, 34, 56, 60 ]
console.log(sinkingSort([42]));                                  // [ 42 ]
console.log(sinkingSort([]));                                    // []
console.log(sinkingSort([9, 8, 7, 6, 5, 4], 1, 4));              // [ 9, 5, 6, 7, 8, 4 ]  only positions 1 to 4

// The 3 lowest values, after only 3 passes.
console.log(kLowest([34, 12, 22, 9, 4, 60, 56, 14], 3));         // [ 4, 9, 12 ]

// Trace of one pass: [5, 2, 9, 1, 7], pass j = 0 (i goes from 4 down to 1).
/*
    start              [5, 2, 9, 1, 7]
    i = 4: 1 > 7? no   [5, 2, 9, 1, 7]
    i = 3: 9 > 1? yes  [5, 2, 1, 9, 7]   swap, the 1 sinks one place
    i = 2: 2 > 1? yes  [5, 1, 2, 9, 7]   swap
    i = 1: 5 > 1? yes  [1, 5, 2, 9, 7]   swap, the 1 reaches the bottom
    The smallest value is now at index 0. Pass j = 1 does the same for
    indexes 4 down to 2, and so on.
*/
