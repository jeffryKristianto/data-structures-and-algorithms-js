/*
 * Question 6.5: Unmatched One
 *
 * Say you have an array with transaction numbers, and each number should
 * appear twice somewhere in the array, but you know there was a mistake,
 * and there's a single transaction that appears only once. How do you
 * detect it?
 */

// Your solution:
/*
    Use the technique of counting sort: a count array that holds, for each
    transaction number, how many times it appears. Every number should have
    a count of 2, so look for the entry whose count is 1. Its index (plus
    the smallest number, if the index is shifted) is the unmatched
    transaction number.
*/

/*
    Review: the idea is correct. Three points to tighten.

    1. The answer is the INDEX of the entry whose count is 1 (plus minKey
       when the index is shifted, as in the counting sort code), not the
       count itself.

    2. The count array needs one slot for every value from minKey to
       maxKey. Transaction numbers can be large, sparse or not integers
       (for example "TX-48213"): the numbers 7 and 9,000,000,000 would need
       a huge array. A Map stores a count only for the numbers that appear,
       so it takes O(n) memory whatever the range, and it also works for
       strings.

    3. Assumption: every other number appears exactly twice and exactly one
       appears once. If a number could appear three times, look for an odd
       count instead.

    Full answer: count how many times each transaction number appears (a
    counting array, or better a Map) and return the number whose count is
    1. If memory matters and the numbers are integers, XOR all of them: the
    pairs cancel and only the unmatched number is left.
*/

// Your answer: a counting array, as in counting sort.
// Time O(n + range). Extra memory O(range).
const findUnmatchedCounting = (arr) => {
    const minKey = Math.min(...arr);
    const maxKey = Math.max(...arr);

    const count = new Array(maxKey - minKey + 1).fill(0);
    arr.forEach((v) => count[v - minKey]++);

    return count.indexOf(1) + minKey;       // the index of the 1, shifted back
};

// Review: a Map of counts. Time O(n). Extra memory O(n), whatever the range.
const findUnmatchedMap = (arr) => {
    const count = new Map();
    arr.forEach((v) => count.set(v, (count.get(v) || 0) + 1));

    for (const [v, c] of count) {
        if (c === 1) {
            return v;
        }
    }
};

// Review: toggle a Set. Add a number if it is absent, remove it if it is
// present. Every pair is added and then removed, so the unmatched number
// is the only one left. Time O(n). Extra memory O(n).
const findUnmatchedSet = (arr) => {
    const open = new Set();
    arr.forEach((v) => (open.has(v) ? open.delete(v) : open.add(v)));

    return [...open][0];
};

// Review: sort, then compare the pairs arr[0] and arr[1], arr[2] and
// arr[3], and so on. The first pair that differs shows the unmatched one.
// If all the pairs match, the unmatched number is the last element (it has
// no partner). Time O(n log n).
const findUnmatchedSort = (arr) => {
    const sorted = [...arr].sort((a, b) => a - b);

    for (let i = 0; i < sorted.length - 1; i += 2) {
        if (sorted[i] !== sorted[i + 1]) {
            return sorted[i];
        }
    }

    return sorted[sorted.length - 1];
};

// Review: XOR of all numbers. a ^ a = 0 and a ^ 0 = a, so every pair
// cancels and only the unmatched number is left. Time O(n). Extra memory O(1).
// Only for integers: JavaScript's ^ works on 32-bit integers.
const findUnmatchedXor = (arr) => arr.reduce((acc, v) => acc ^ v, 0);

const methods = {
    findUnmatchedCounting,
    findUnmatchedMap,
    findUnmatchedSet,
    findUnmatchedSort,
    findUnmatchedXor,
};

// ---- Demo ----

// Example: 7 is the only number that appears once.
console.log(findUnmatchedCounting([4821, 9034, 4821, 1150, 9034, 1150, 7]));  // 7

const cases = [
    { label: "first element", arr: [5, 8, 3, 8, 3] },
    { label: "last element", arr: [8, 3, 8, 3, 5] },
    { label: "smallest number", arr: [9, 2, 9, 7, 7, 1, 2] },
    { label: "largest number", arr: [2, 9, 9, 7, 7, 2, 40] },
    { label: "negative numbers", arr: [-3, 8, -3, 5, 8, -10, 5] },
    { label: "only one element", arr: [42] },
];

for (const { label, arr } of cases) {
    const results = Object.entries(methods).map(([name, fn]) => `${name.replace("findUnmatched", "")}=${fn(arr)}`);
    console.log(`${label.padEnd(18)} ${JSON.stringify(arr).padEnd(26)} ${results.join("  ")}`);
}

// Many random inputs: k pairs of distinct numbers plus one unmatched number, shuffled.
let failures = 0;
for (let t = 0; t < 2000; t++) {
    const k = Math.floor(Math.random() * 20);
    const numbers = new Set();
    while (numbers.size < k + 1) {
        numbers.add(Math.floor(Math.random() * 2001) - 1000);
    }
    const [single, ...paired] = [...numbers];
    const arr = [single, ...paired, ...paired].sort(() => Math.random() - 0.5);

    for (const fn of Object.values(methods)) {
        if (fn(arr) !== single) {
            failures++;
        }
    }
}
console.log("random tests, wrong answers:", failures);                        // 0

// Where the methods differ: large, sparse numbers.
const big = [5_000_000_001, 7, 5_000_000_001, 7, 9_000_000_123];
const slots = Math.max(...big) - Math.min(...big) + 1;
console.log("counting array would need", slots.toLocaleString("en-US"), "slots for 3 different numbers");
console.log("Map:", findUnmatchedMap(big));                                    // 9000000123
console.log("Set:", findUnmatchedSet(big));                                    // 9000000123
console.log("Sort:", findUnmatchedSort(big));                                  // 9000000123
console.log("XOR:", findUnmatchedXor(big), "(wrong: ^ keeps only 32 bits)");

// Strings (for example "TX-48213"): only the Map and the Set work.
const ids = ["TX-2", "TX-9", "TX-2", "TX-5", "TX-9"];
console.log("Map on strings:", findUnmatchedMap(ids));                         // TX-5
console.log("Set on strings:", findUnmatchedSet(ids));                         // TX-5
