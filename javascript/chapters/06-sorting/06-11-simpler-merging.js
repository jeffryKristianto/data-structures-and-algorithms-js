/*
 * Question 6.11: Simpler Merging?
 *
 * When merging halves in merge sort, you wrote the following (look
 * specifically at the text in bold):
 *
 *     for (let i = left; i <= right; i++) {
 *       if (ll !== arrL.length && (rr === arrR.length || !arrR[ll] > arrL[rr]))
 *     {
 *         ...
 *       } else {
 *         ...
 *       }
 *     }
 *
 * Why is it written that way? You always want to compare using the
 * greater-than operator to be able to easily substitute a function for
 * more complex comparisons, but why not write arr[rr]>arr[ll] instead?
 */

// Your solution:

// Answer:
//
// (The book prints `!arrR[ll] > arrL[rr]`. That is a typo: `!` binds tighter than `>`, and the
//  indexes are mixed up. The intended condition is `!(arrL[ll] > arrR[rr])`, i.e. "left <= right".)
//
// The condition decides "take the next element from the LEFT half?". Compare the two forms
// when the two front elements are EQUAL:
//
//   !(arrL[ll] > arrR[rr])   equal -> not greater -> true  -> take from LEFT  -> stable
//   arrR[rr] > arrL[ll]      equal -> not greater -> false -> take from RIGHT -> NOT stable
//
// Writing arrR[rr] > arrL[ll] looks like the same test, but it is the opposite question
// ("is right strictly greater?"). For equal elements it picks the right one first, so equal
// elements swap their original order. The negated `>` keeps the left element first on ties,
// which is what makes merge sort stable, and it still uses only `>`, so a `greater(a, b)`
// function can replace the operator.

const mergeSort = (arr, greater = (a, b) => a > b) => {
    if (arr.length < 2) return arr;
    const mid = Math.floor(arr.length / 2);
    const arrL = mergeSort(arr.slice(0, mid), greater);
    const arrR = mergeSort(arr.slice(mid), greater);

    const result = [];
    let ll = 0, rr = 0;
    while (ll < arrL.length || rr < arrR.length) {
        if (ll !== arrL.length && (rr === arrR.length || !greater(arrL[ll], arrR[rr]))) {
            result.push(arrL[ll++]);
        } else {
            result.push(arrR[rr++]);
        }
    }
    return result;
};

// Same, but with the "simpler" test greater(arrR[rr], arrL[ll]).
const mergeSortSimpler = (arr, greater = (a, b) => a > b) => {
    if (arr.length < 2) return arr;
    const mid = Math.floor(arr.length / 2);
    const arrL = mergeSortSimpler(arr.slice(0, mid), greater);
    const arrR = mergeSortSimpler(arr.slice(mid), greater);

    const result = [];
    let ll = 0, rr = 0;
    while (ll < arrL.length || rr < arrR.length) {
        if (ll !== arrL.length && (rr === arrR.length || greater(arrR[rr], arrL[ll]))) {
            result.push(arrL[ll++]);
        } else {
            result.push(arrR[rr++]);
        }
    }
    return result;
};

if (require.main === module) {
    const data = [
        { key: 2, label: "a" }, { key: 1, label: "b" }, { key: 2, label: "c" },
        { key: 1, label: "d" }, { key: 2, label: "e" },
    ];
    const gt = (x, y) => x.key > y.key;
    const show = (a) => a.map((x) => `${x.key}${x.label}`).join(" ");
    console.log("input            :", show(data));                           // 2a 1b 2c 1d 2e
    console.log("!greater(L, R)   :", show(mergeSort(data, gt)));            // 1b 1d 2a 2c 2e  stable
    console.log("greater(R, L)    :", show(mergeSortSimpler(data, gt)));     // 1d 1b 2e 2c 2a  equal keys reversed
}

module.exports = { mergeSort, mergeSortSimpler };
