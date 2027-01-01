/*
 * Question 6.12: Try Not to Be Negative
 *
 * What happens with radix sort if some numbers are negative? Also, what
 * happens if you have noninteger values? Can you do something about
 * this?
 */

// Your solution:

// Answer:
//
// Radix sort (LSD) reads digits with `Math.floor(n / 10**pass) % 10` and uses them as bucket numbers 0..9.
//
// Negative numbers: `%` keeps the sign in JavaScript (-23 % 10 is -3), so the digit is negative and
// `buckets[-3]` is not a bucket: the value is lost or an error happens. Also, the "number of passes"
// is taken from the biggest value, which is wrong for a big negative one.
//
// Non-integers: 3.14 has no digit in the units that the loop reaches. `Math.floor(3.14 / 1) % 10` is 3,
// and the fraction is ignored, so 3.14 and 3.99 look the same: the result is not sorted.
//
// Fixes:
//  - Negatives: (a) subtract the minimum from every value so all are >= 0, sort, add it back; or
//               (b) split: negatives (sort their absolute values, then reverse and negate) and
//               non-negatives (sort normally), then join: negatives first.
//  - Decimals:  multiply by 10^d (d = most decimals any value has) so all become integers, sort, divide back.
//               Round after multiplying (0.1 * 3 = 0.30000000000000004). This is only safe while the scaled
//               values stay below Number.MAX_SAFE_INTEGER.
//  - Any number: sort by the IEEE-754 bit pattern (flip the sign bit, and all bits of negatives).

const radixSortNonNegative = (arr) => {
    const max = Math.max(...arr);
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
        const buckets = Array(10).fill(0).map(() => []);
        arr.forEach((v) => buckets[Math.floor(v / exp) % 10].push(v));
        arr = buckets.flat();
    }
    return arr;
};

const decimalsOf = (x) => {
    const s = String(x);
    if (s.includes("e")) throw new RangeError("exponent notation is not supported: " + s);
    return s.includes(".") ? s.split(".")[1].length : 0;
};

const radixSort = (arr) => {
    if (arr.length < 2) return [...arr];

    const d = Math.max(...arr.map(decimalsOf));
    const factor = 10 ** d;
    const ints = arr.map((v) => Math.round(v * factor));          // non-integers -> integers

    const min = Math.min(...ints);
    const shifted = ints.map((v) => v - min);                      // negatives -> non-negatives

    return radixSortNonNegative(shifted).map((v) => (v + min) / factor);
};

if (require.main === module) {
    try {
        console.log("plain radix on negatives:", radixSortNonNegative([170, -45, 75, -90, 802, 24]));
    } catch (e) {
        console.log("plain radix on negatives: fails -", e.message);
    }
    console.log("plain radix on decimals  :", radixSortNonNegative([3.99, 3.14, 3.5, 3.01]));   // not sorted (fractions ignored)

    console.log(radixSort([170, -45, 75, -90, 802, 24, -2, 66]));   // [ -90, -45, -2, 24, 66, 75, 170, 802 ]
    console.log(radixSort([3.99, 3.14, 3.5, 3.01, -1.25, 0]));      // [ -1.25, 0, 3.01, 3.14, 3.5, 3.99 ]
    console.log(radixSort([0.1, 0.3, 0.2]));                        // [ 0.1, 0.2, 0.3 ]
    console.log(radixSort([]), radixSort([5]));                     // [] [ 5 ]

    let wrong = 0;
    for (let t = 0; t < 3000; t++) {
        const data = Array.from({ length: Math.floor(Math.random() * 30) }, () =>
            Math.round((Math.random() - 0.5) * 20000) / 100);        // -100 to 100, two decimals
        const expected = [...data].sort((a, b) => a - b);
        if (JSON.stringify(radixSort(data)) !== JSON.stringify(expected)) wrong++;
    }
    console.log("wrong results:", wrong, "of 3000");
}

module.exports = { radixSort };
