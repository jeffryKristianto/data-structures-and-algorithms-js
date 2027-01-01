/*
 * Question 6.9: Stable Shell?
 *
 * Is Shell sort stable?
 */

// Answer: No. Shell sort is NOT stable.
//
// Why:
// - Insertion sort (gap = 1) is stable: it only moves an element past bigger
//   elements (`arr[j - gap] > temp`), so equal elements never cross each other.
// - Shell sort runs insertion sort with bigger gaps first. With a gap, an element
//   jumps over `gap - 1` elements it is never compared with. One of them can be
//   equal to it, so the two equal elements swap their relative order.
// - The later passes (down to gap = 1) only fix the order between different keys.
//   They never swap two equal keys back, because equal keys are not "greater".
//
// Counterexample (5 elements -> gaps 4, 1):
//
//   keys:    2  2  1  3  0
//   labels:  a  b  .  .  .
//
//   gap 4:  compare position 0 (2a) with position 4 (0). 2a > 0, so they swap.
//           [0, 2b, 1, 3, 2a]      2b is now BEFORE 2a  (they were a, b)
//   gap 1:  plain insertion sort. It never moves equal elements past each other.
//           [0, 1, 2b, 2a, 3]      2b stays before 2a   -> order of equals changed
//
// Input had 2a before 2b, the output has 2b before 2a, so it is not stable.

const shellSort = (arr, lower = (a, b) => a < b, from = 0, to = arr.length - 1) => {
    const gaps = [1];
    while (gaps[0] < (to - from) / 3) {
        gaps.unshift(gaps[0] * 3 + 1);
    }

    gaps.forEach((gap) => {
        for (let i = from + gap; i <= to; i++) {
            const temp = arr[i];
            let j;

            for (j = i; j >= from + gap && lower(temp, arr[j - gap]); j -= gap) {
                arr[j] = arr[j - gap];
            }
            arr[j] = temp;
        }
    });

    return arr;
};

const byKey = (a, b) => a.key < b.key;
const show = (arr) => arr.map((x) => `${x.key}${x.label}`).join(" ");

if (require.main === module) {
    const input = [
        { key: 2, label: "a" },
        { key: 2, label: "b" },
        { key: 1, label: "c" },
        { key: 3, label: "d" },
        { key: 0, label: "e" },
    ];
    console.log("input :", show(input));                       // 2a 2b 1c 3d 0e
    console.log("output:", show(shellSort([...input], byKey))); // 0e 1c 2b 2a 3d   (2b before 2a: NOT stable)

    // Search for counterexamples with random data: how often is the order of equals broken?
    let unstable = 0;
    const runs = 10000;
    for (let t = 0; t < runs; t++) {
        const n = 5 + Math.floor(Math.random() * 20);
        const data = Array.from({ length: n }, (_, i) => ({ key: Math.floor(Math.random() * 5), label: i }));
        const sorted = shellSort([...data], byKey);
        for (let i = 1; i < sorted.length; i++) {
            if (sorted[i - 1].key === sorted[i].key && sorted[i - 1].label > sorted[i].label) {
                unstable++;
                break;
            }
        }
    }
    console.log(`unstable results: ${unstable} of ${runs} random arrays`);

    // For comparison: with gap = 1 only (plain insertion sort) the order of equals always stays.
    console.log("gap 1 only is stable; that is why insertion sort is stable and Shell sort is not.");
}

module.exports = { shellSort };

// How to make it stable (if you need it):
// - Add the original position as a tie-breaker: compare (key, index) pairs, so no two
//   elements are ever equal. Cost: extra memory and a slower comparison.
// - Or use a sort that is stable by design (insertion sort, merge sort, counting sort).
