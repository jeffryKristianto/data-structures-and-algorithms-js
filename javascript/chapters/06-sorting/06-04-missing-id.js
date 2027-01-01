/*
 * Question 6.4: Missing ID
 *
 * Imagine you got a set of six-digit IDs, but the count is under
 * 1,000,000, so at least one ID is missing. How can you find one?
 */

// Your solution:
/*
    Create an array of 1,000,000 elements and set every element to 0. For
    each ID, mark the element at the index given by the ID (for example,
    000001 is index 1 and 999999 is index 999999). Then iterate over the
    array, starting from index 1 (assuming index 0 is not a valid ID). An
    element that is still 0 is a missing ID: its index is the ID.
*/

/*
    Review: the approach is right (it is the bitmap idea of the chapter),
    but index 0 is a valid ID.

    Six-digit IDs go from 000000 to 999999, which is exactly 1,000,000
    possible values. That is why "the count is under 1,000,000" guarantees
    that one is missing. If 000000 were not valid, there would be only
    999,999 possible IDs, and a set of 999,999 of them would have none
    missing. So the scan must start at index 0. Starting at index 1 fails
    when 000000 is the only missing ID.

    Other points:
    - The question asks for ONE missing ID, so stop at the first 0.
    - A plain array uses a whole number per slot. A real bitmap uses one
      bit per ID: 1,000,000 bits is about 125 KB (a Uint8Array is 1 MB).
    - Duplicates in the input do no harm: marking a slot twice is fine.
    - Cost: one pass to mark (O(n)) plus one pass to scan (O(1,000,000)).
      Because n < 1,000,000, at least one slot stays 0 (pigeonhole).
*/

const SIZE = 1_000_000;                                   // IDs 000000 to 999999
const pad = (id) => String(id).padStart(6, "0");

// Your answer, corrected to scan from index 0.
const findMissing = (ids, size = SIZE) => {
    const seen = new Uint8Array(size);                    // all 0
    ids.forEach((id) => {
        seen[id] = 1;
    });

    for (let i = 0; i < size; i++) {
        if (seen[i] === 0) {
            return i;                                     // stop at the first missing ID
        }
    }

    return -1;                                            // nothing is missing (cannot happen if n < size)
};

// Your answer as written: the scan starts at index 1.
const findMissingFrom1 = (ids, size = SIZE) => {
    const seen = new Uint8Array(size);
    ids.forEach((id) => {
        seen[id] = 1;
    });

    for (let i = 1; i < size; i++) {
        if (seen[i] === 0) {
            return i;
        }
    }

    return -1;
};

// Other answer (review): sort, then look for the first gap.
// The missing ID can be at the start, in the middle or at the end.
// Cost: O(n log n).
const findMissingBySort = (ids, size = SIZE) => {
    const sorted = [...ids].sort((a, b) => a - b);

    let expected = 0;                                     // the ID that should come next
    for (const id of sorted) {
        if (id > expected) {
            return expected;                              // a gap: expected was skipped
        }
        if (id === expected) {
            expected++;
        }                                                 // id < expected is a duplicate: ignore it
    }

    return expected < size ? expected : -1;               // missing at the end, or nothing missing
};

// Other answer (review): count by blocks of 1,000 IDs, so the memory is
// tiny (1,000 counters). It assumes the IDs are distinct (it is a set).
// Pass 1: count the IDs in each block. A block with fewer than 1,000 IDs
// has a missing ID. Pass 2: search inside that block only.
const findMissingByBlocks = (ids, size = SIZE, blockSize = 1000) => {
    const blockCount = new Array(size / blockSize).fill(0);
    ids.forEach((id) => blockCount[Math.floor(id / blockSize)]++);

    const block = blockCount.findIndex((c) => c < blockSize);
    if (block === -1) {
        return -1;
    }

    const seen = new Uint8Array(blockSize);
    ids.forEach((id) => {
        if (Math.floor(id / blockSize) === block) {
            seen[id - block * blockSize] = 1;
        }
    });

    return block * blockSize + seen.indexOf(0);
};

// ---- Demo ----

// All IDs from 0 to 999,999 except the ones in `missing`, in random order.
const makeIds = (missing) => {
    const skip = new Set(missing);
    const ids = [];
    for (let id = 0; id < SIZE; id++) {
        if (!skip.has(id)) {
            ids.push(id);
        }
    }
    return ids.sort(() => Math.random() - 0.5);
};

const methods = { findMissing, findMissingFrom1, findMissingBySort, findMissingByBlocks };

// Small example first, to see it: 10 possible IDs (0 to 9), three missing.
const small = [7, 3, 0, 9, 1, 8, 2];
console.log("small example, missing is one of 4, 5, 6:", findMissing(small, 10));   // 4

// Full size: each case removes some IDs, and the answer must be one of them.
const cases = [
    { label: "only 000000 missing", missing: [0] },
    { label: "only 999999 missing", missing: [999999] },
    { label: "only 500000 missing", missing: [500000] },
    { label: "a few missing", missing: [17, 123456, 888888] },
    { label: "many missing (every 1000th ID)", missing: Array.from({ length: 1000 }, (_, i) => i * 1000 + 7) },
];

for (const { label, missing } of cases) {
    const ids = makeIds(missing);
    const results = Object.entries(methods).map(([name, fn]) => {
        const found = fn(ids);
        const ok = missing.includes(found);
        return `${name}=${found === -1 ? "none" : pad(found)}${ok ? "" : " (WRONG)"}`;
    });
    console.log(`${label.padEnd(32)} ${results.join("  ")}`);
}
/*
    Expected: every method finds a missing ID, except findMissingFrom1 in
    the case "only 000000 missing": it skips index 0 and reports "none".
*/
