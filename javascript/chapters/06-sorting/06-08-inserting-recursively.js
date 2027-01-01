/*
 * Question 6.8: Inserting Recursively
 *
 * Can you implement insertion sort in a recursive way?
 */

// Your solution:

/*
    Insertion sort, in words: the part to the left of i is already sorted
    (the "hand of cards"); take the element at i and slide it left until it
    is in place. Repeat for every i.

    Recursive version: to sort the range from..to,
        1. sort from..to - 1 recursively (the hand of cards),
        2. insert the last element, arr[to], into that sorted part.
    Base case: a range of 0 or 1 elements is already sorted (to <= from).

    The insertion itself can be recursive too: if the left neighbour is
    bigger, swap and keep inserting one place to the left. Otherwise stop.
*/

// Step 2: slide arr[j] left into the sorted part that starts at `from`.
const insert = (arr, from, j) => {
    if (j > from && arr[j - 1] > arr[j]) {
        [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
        insert(arr, from, j - 1);
    }
};

// Step 1 + 2: sort from..to - 1, then insert arr[to].
const insertionSortRecursive = (arr, from = 0, to = arr.length - 1) => {
    if (to > from) {
        insertionSortRecursive(arr, from, to - 1);     // sort the first part
        insert(arr, from, to);                         // put the last element in place
    }

    return arr;
};

/*
    Trace of insertionSortRecursive([5, 2, 9, 1, 7]) (from = 0, to = 4).
    The calls go down first, and the insertions happen on the way back up:

    sort(0,4)
      sort(0,3)
        sort(0,2)
          sort(0,1)
            sort(0,0)  base case, nothing to do
            insert(0,1): 5 > 2, swap        [2, 5, 9, 1, 7]
          insert(0,2): 5 > 9? no, stop      [2, 5, 9, 1, 7]
        insert(0,3): 9 > 1, swap            [2, 5, 1, 9, 7]
                     5 > 1, swap            [2, 1, 5, 9, 7]
                     2 > 1, swap            [1, 2, 5, 9, 7]
      insert(0,4): 9 > 7, swap              [1, 2, 5, 7, 9]
                   5 > 7? no, stop
*/

console.log(insertionSortRecursive([5, 2, 9, 1, 7]));             // [ 1, 2, 5, 7, 9 ]  random order
console.log(insertionSortRecursive([1, 2, 3, 4, 5]));             // [ 1, 2, 3, 4, 5 ]  already sorted
console.log(insertionSortRecursive([5, 4, 3, 2, 1]));             // [ 1, 2, 3, 4, 5 ]  reversed
console.log(insertionSortRecursive([3, 1, 3, 2, 1]));             // [ 1, 1, 2, 3, 3 ]  duplicates
console.log(insertionSortRecursive([34, 12, 22, 9, 4, 60, 56, 14])); // [ 4, 9, 12, 14, 22, 34, 56, 60 ]
console.log(insertionSortRecursive([42]));                        // [ 42 ]
console.log(insertionSortRecursive([]));                          // []
console.log(insertionSortRecursive([9, 8, 7, 6, 5, 4], 1, 4));    // [ 9, 5, 6, 7, 8, 4 ]  only positions 1 to 4

/*
    Things to know about the recursive version:
    - It does the same comparisons and the same swaps as the loop version, so
      the cost is the same: O(n) at best (sorted), O(n^2) at worst. It is also
      stable (it swaps only when the left value is strictly bigger).
    - Each recursive call uses a stack frame, so the depth grows with n (see the test at
      the end of the file). The loop version has no such limit, so in practice the
      loop is the better choice. This version is for learning.
*/

// Stack depth: the recursion is as deep as the array is long.
for (const n of [1000, 5000, 20000]) {
    const reversed = Array.from({ length: n }, (_, i) => n - i);
    try {
        insertionSortRecursive(reversed);
        console.log(n, "elements: ok");
    } catch (e) {
        console.log(n, "elements:", e.constructor.name + ":", e.message);
    }
}
// 1000 elements: ok
// 5000 elements: ok
// 20000 elements: RangeError: Maximum call stack size exceeded   (the limit is about 10,000 frames here)
