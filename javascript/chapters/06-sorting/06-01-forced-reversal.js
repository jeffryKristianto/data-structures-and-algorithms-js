/*
 * Question 6.1: Forced Reversal
 *
 * Suppose you want to order a set of numbers in descending order, but
 * you have a sorting function that sorts only in ascending order with no
 * options whatsoever to change how it works. How can you manage to sort
 * your data as you wish?
 */

// Your solution:
/*
    Call the function, so the array is sorted in ascending order. Then copy
    the sorted array into a new array, reading it from the end to the start.
    The new array is in descending order.
*/

// The only sort we are allowed to use: ascending order, no options.
const sortAscending = (arr) => arr.sort((a, b) => a - b);

// Solution 1 (your answer): sort, then copy from the end into a new array.
// Cost: O(n log n) for the sort + O(n) for the copy = O(n log n),
// with O(n) extra memory for the new array.
const descendingByCopy = (arr) => {
    sortAscending(arr);

    const result = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        result.push(arr[i]);
    }

    return result;
};

// Solution 2 (review): reverse in place, so no new array is needed.
// Swap the first and last elements, then the second and the one before
// the last, and so on, until the two ends meet in the middle.
// Cost: O(n log n) + O(n), with O(1) extra memory.
const descendingInPlace = (arr) => {
    sortAscending(arr);

    for (let i = 0, j = arr.length - 1; i < j; i++, j--) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr;
};

// Solution 3 (review): negate the numbers, sort, negate them back.
// The biggest number becomes the smallest after negation, so the ascending
// sort puts it first. Works for numbers only. Cost: O(n log n) + 2 x O(n).
const descendingByNegation = (arr) => {
    const negated = arr.map((v) => -v);
    sortAscending(negated);

    return negated.map((v) => -v);
};

console.log(descendingByCopy([5, 2, 9, 1, 7]));          // [ 9, 7, 5, 2, 1 ]
console.log(descendingInPlace([5, 2, 9, 1, 7]));         // [ 9, 7, 5, 2, 1 ]
console.log(descendingByNegation([5, 2, 9, 1, 7]));      // [ 9, 7, 5, 2, 1 ]
console.log(descendingByCopy([34, 12, 22, 9, 4, 60, 56, 14])); // [ 60, 56, 34, 22, 14, 12, 9, 4 ]
console.log(descendingByCopy([3, 1, 3, 2, 1]));          // [ 3, 3, 2, 1, 1 ]  duplicates
console.log(descendingByCopy([]));                       // []
console.log(descendingByCopy([42]));                     // [ 42 ]

/*
    Difference between the solutions: stability.

    If the data has equal keys (records sorted by one field), "sort
    ascending, then reverse" also reverses the order of the equal items:
    they come out in the opposite of their original order. Negating the
    keys and using a stable sort keeps equal items in their original
    order. For plain numbers you cannot see the difference, but for
    records you can:
*/
const records = [
    { key: 2, name: "first 2" },
    { key: 1, name: "only 1" },
    { key: 2, name: "second 2" },
];

// Stable ascending sort of the records by key (Array.prototype.sort is stable).
const sortRecordsAscending = (arr) => arr.sort((a, b) => a.key - b.key);

// Sort ascending, then reverse: the equal keys end up reversed.
const reversed = sortRecordsAscending([...records]).reverse();
console.log(reversed.map((r) => r.name));
// [ 'second 2', 'first 2', 'only 1' ]   the two 2s changed order

// Negate the keys, sort ascending (stable), and keep the original records.
const byNegation = [...records]
    .map((r) => ({ ...r, key: -r.key }))
    .sort((a, b) => a.key - b.key)
    .map((r) => r.name);
console.log(byNegation);
// [ 'first 2', 'second 2', 'only 1' ]   the two 2s kept their order
