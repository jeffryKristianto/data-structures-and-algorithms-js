/*
 * Question 6.13: Fill It Up!
 *
 * In radix sort, imagine you wanted to initialize the buckets array with
 * 10 empty arrays, and you did it as follows:
 *
 *     const buckets = Array(10).fill(0).map(() => []);
 *
 * Why wouldn't the following alternative work?
 *
 *     const buckets = Array(10).fill([])
 *
 * And what about this other possibility?
 *
 *     const buckets = Array(10).map(() => [])
 */

// Your solution:

// Answer:
//
// 1) Array(10).fill([])
//    `fill` evaluates `[]` ONCE and puts the same array object in all 10 slots. The 10 "buckets"
//    are one array seen through 10 names. Pushing into buckets[3] also changes buckets[7], so every
//    number ends up in every bucket.
//
// 2) Array(10).map(() => [])
//    Array(10) has 10 empty slots (holes), not 10 values. `map` skips holes, so the callback never runs
//    and the result is still 10 holes. buckets[3] is undefined, and buckets[3].push(x) throws a TypeError.
//
// 3) Array(10).fill(0).map(() => [])
//    `fill(0)` gives real values, so `map` visits every slot, and the callback creates a NEW [] each time.
//    (Other ways: Array.from({ length: 10 }, () => []) or [...Array(10)].map(() => []).)

if (require.main === module) {
    const shared = Array(10).fill([]);
    shared[3].push("x");
    console.log("fill([])         :", JSON.stringify(shared));           // x shows in all 10 buckets
    console.log("same array?      :", shared[0] === shared[9]);          // true

    const holes = Array(10).map(() => []);
    console.log("Array(10).map    :", holes, "- slot 3 is", holes[3]);   // [ <10 empty items> ] - slot 3 is undefined
    try {
        holes[3].push("x");
    } catch (e) {
        console.log("push on a hole  : TypeError -", e.message);
    }

    const good = Array(10).fill(0).map(() => []);
    good[3].push("x");
    console.log("fill(0).map     :", JSON.stringify(good));             // only bucket 3 has x
    console.log("same array?      :", good[0] === good[9]);              // false

    const alt = Array.from({ length: 10 }, () => []);
    alt[3].push("x");
    console.log("Array.from       :", JSON.stringify(alt));
}
