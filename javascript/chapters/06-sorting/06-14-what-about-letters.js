/*
 * Question 6.14: What About Letters?
 *
 * How would you modify radix sort to work with alphabetical strings?
 */

// Your solution:

// Answer:
//
// Radix sort (LSD) sorts by one "digit" at a time, from the least significant to the most significant,
// using a stable bucket pass each time. For strings, a "digit" is a character:
//
//  1. Digit = the character at a position; bucket = its char code (0..255 for ASCII/Latin-1, or 26 letters
//     if the data is only a-z; use a Map or a bigger table for full Unicode).
//  2. Strings have different lengths. Make the length equal by treating a missing character as
//     "smaller than any letter": give it bucket 0 and shift real characters by +1. Then "car" < "card".
//  3. Start at the LAST position (the longest length) and go back to position 0. Each pass is stable, so the
//     earlier (more significant) positions decide the final order, and ties keep the order of the previous pass.
//  4. Case: "Zebra" < "apple" by char code. For a dictionary order, sort by `toLowerCase()` (or compare on a
//     normalized key) and keep the original text in the bucket.
//
// Cost: O(L * (n + R)) for L = longest string length, R = alphabet size.
// Fast when the strings are short and the alphabet is small; a long string makes more passes.

const radixSortStrings = (arr) => {
    if (arr.length < 2) return [...arr];

    const longest = Math.max(...arr.map((s) => s.length));
    const codeMax = Math.max(...arr.map((s) => Math.max(0, ...[...s].map((c) => c.charCodeAt(0)))));

    let result = [...arr];
    for (let pos = longest - 1; pos >= 0; pos--) {
        const buckets = Array.from({ length: codeMax + 2 }, () => []);        // bucket 0 = "no character here"
        result.forEach((s) => {
            const code = pos < s.length ? s.charCodeAt(pos) + 1 : 0;
            buckets[code].push(s);
        });
        result = buckets.flat();
    }
    return result;
};

if (require.main === module) {
    console.log(radixSortStrings(["banana", "apple", "cherry", "app", "apple pie", "ban", "", "Zebra", "apple"]));
    // [ '', 'Zebra', 'app', 'apple', 'apple', 'apple pie', 'ban', 'banana', 'cherry' ]   (capital letters first)

    const ci = (arr) => {
        // case-insensitive: sort by a lower-case key, keep the original
        const keyed = arr.map((s) => ({ s, k: s.toLowerCase() }));
        const sorted = radixSortStrings(keyed.map((x) => x.k));
        const pool = new Map();
        keyed.forEach((x) => (pool.get(x.k) ?? pool.set(x.k, []).get(x.k)).push(x.s));
        return sorted.map((k) => pool.get(k).shift());
    };
    console.log(ci(["banana", "Apple", "cherry", "app", "Zebra", "apple"]));
    // [ 'app', 'Apple', 'apple', 'banana', 'cherry', 'Zebra' ]

    let wrong = 0;
    for (let t = 0; t < 3000; t++) {
        const data = Array.from({ length: Math.floor(Math.random() * 20) }, () =>
            Array.from({ length: Math.floor(Math.random() * 6) }, () => "abc".charAt(Math.floor(Math.random() * 3))).join(""));
        const expected = [...data].sort();
        if (JSON.stringify(radixSortStrings(data)) !== JSON.stringify(expected)) wrong++;
    }
    console.log("wrong results:", wrong, "of 3000");
}

module.exports = { radixSortStrings };
