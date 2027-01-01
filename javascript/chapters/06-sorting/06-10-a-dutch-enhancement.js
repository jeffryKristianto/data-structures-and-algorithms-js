/*
 * Question 6.10: A Dutch Enhancement
 *
 * The Dutch National Flag Problem requires you to arrange an array with
 * elements that are either red, white, or blue, so all red elements come
 * first, followed by all white ones, and finishing with all blue ones,
 * as in the Dutch national flag. Show how you may similarly enhance
 * quicksort's performance with repeated elements by rearranging the
 * array to be sorted into three parts: all elements less than the pivot,
 * all elements equal to the pivot, and all elements greater than the
 * pivot. The middle part won't need any further sorting.
 */

// Your solution:

// Answer: partition into THREE zones instead of two (Dijkstra's Dutch flag partition).
//
//   left ... lt-1 | lt ... i-1 | i ... gt | gt+1 ... right
//     < pivot     |  == pivot  | unknown  |   > pivot
//
// Three pointers walk the range, and arr[i] is the element being looked at:
//   arr[i] < pivot -> swap with arr[lt], lt++ and i++  (the swapped-in value is "equal", already seen)
//   arr[i] > pivot -> swap with arr[gt], gt--          (do NOT move i: the value that came in is unknown)
//   arr[i] == pivot -> i++
// The loop stops when i > gt: no unknown zone is left.
//
// Then the "equal" zone lt..gt is in its final place. Only the two outer zones are
// sorted recursively:  quickSort(left, lt - 1) and quickSort(gt + 1, right).
//
// Why it helps: with the normal partition, every copy of the pivot goes to one side, so an
// array of all-equal values is the worst case (O(n^2)). Here all equal values are removed
// in one pass, so all-equal input costs O(n). With few distinct values, each value is
// removed once, so the cost is about O(n * number of distinct values).

const quickSort = (arr, left = 0, right = arr.length - 1) => {
    if (left < right) {
        const pivot = arr[right];

        let lt = left;
        let i = left;
        let gt = right;
        while (i <= gt) {
            if (arr[i] < pivot) {
                [arr[lt], arr[i]] = [arr[i], arr[lt]];
                lt++;
                i++;
            } else if (arr[i] > pivot) {
                [arr[i], arr[gt]] = [arr[gt], arr[i]];
                gt--;
            } else {
                i++;
            }
        }

        quickSort(arr, left, lt - 1);
        quickSort(arr, gt + 1, right);
    }

    return arr;
};

// For comparison: the book's quick sort (two zones), counting comparisons and recursion depth.
const classic = (arr, stats, left = 0, right = arr.length - 1, depth = 1) => {
    if (left < right) {
        stats.depth = Math.max(stats.depth, depth);
        const pivot = arr[right];
        let p = left;
        for (let j = left; j < right; j++) {
            stats.comparisons++;
            if (pivot > arr[j]) {
                [arr[p], arr[j]] = [arr[j], arr[p]];
                p++;
            }
        }
        [arr[p], arr[right]] = [arr[right], arr[p]];
        classic(arr, stats, left, p - 1, depth + 1);
        classic(arr, stats, p + 1, right, depth + 1);
    }
    return arr;
};

const dutch = (arr, stats, left = 0, right = arr.length - 1, depth = 1) => {
    if (left < right) {
        stats.depth = Math.max(stats.depth, depth);
        const pivot = arr[right];
        let lt = left, i = left, gt = right;
        while (i <= gt) {
            stats.comparisons++;
            if (arr[i] < pivot) {
                [arr[lt], arr[i]] = [arr[i], arr[lt]];
                lt++;
                i++;
            } else if (arr[i] > pivot) {
                [arr[i], arr[gt]] = [arr[gt], arr[i]];
                gt--;
            } else {
                i++;
            }
        }
        dutch(arr, stats, left, lt - 1, depth + 1);
        dutch(arr, stats, gt + 1, right, depth + 1);
    }
    return arr;
};

if (require.main === module) {
    console.log(quickSort([3, 1, 3, 2, 1, 3, 2]));   // [ 1, 1, 2, 2, 3, 3, 3 ]
    console.log(quickSort([5, 5, 5, 5]));            // [ 5, 5, 5, 5 ]
    console.log(quickSort([9, 8, 7, 6, 5, 4]));      // [ 4, 5, 6, 7, 8, 9 ]
    console.log(quickSort([42]), quickSort([]));     // [ 42 ] []

    // Trace of one partition: [2, 0, 2, 1, 2, 3, 2]   pivot = 2 (last)
    //   lt i gt   array                 action
    //   0  0  6   [2 0 2 1 2 3 2]       2 == 2: i++
    //   0  1  6   [2 0 2 1 2 3 2]       0 <  2: swap arr[0], arr[1]; lt=1, i=2
    //   1  2  6   [0 2 2 1 2 3 2]       2 == 2: i++
    //   1  3  6   [0 2 2 1 2 3 2]       1 <  2: swap arr[1], arr[3]; lt=2, i=4
    //   2  4  6   [0 1 2 2 2 3 2]       2 == 2: i++
    //   2  5  6   [0 1 2 2 2 3 2]       3 >  2: swap arr[5], arr[6]; gt=5 (i stays)
    //   2  5  5   [0 1 2 2 2 2 3]       2 == 2: i++
    //   2  6  5   stop (i > gt). Equal zone = positions 2..5, greater zone = position 6.

    // Check against the built-in sort.
    let wrong = 0;
    for (let t = 0; t < 5000; t++) {
        const data = Array.from({ length: Math.floor(Math.random() * 40) }, () => Math.floor(Math.random() * 6));
        const expected = [...data].sort((a, b) => a - b);
        if (JSON.stringify(quickSort([...data])) !== JSON.stringify(expected)) wrong++;
    }
    console.log("wrong results:", wrong, "of 5000");

    // Cost on many duplicates (n = 1000).
    const n = 1000;
    const cases = {
        "all equal": () => Array(n).fill(7),
        "3 distinct values": () => Array.from({ length: n }, () => Math.floor(Math.random() * 3)),
        "10 distinct values": () => Array.from({ length: n }, () => Math.floor(Math.random() * 10)),
        "all distinct (random)": () => Array.from({ length: n }, (_, i) => i).sort(() => Math.random() - 0.5),
    };
    console.log("case".padEnd(24), "two zones (cmp, depth)".padEnd(26), "three zones (cmp, depth)");
    for (const [name, make] of Object.entries(cases)) {
        const data = make();
        const a = { comparisons: 0, depth: 0 };
        const b = { comparisons: 0, depth: 0 };
        classic([...data], a);
        dutch([...data], b);
        console.log(name.padEnd(24), `${a.comparisons}, ${a.depth}`.padEnd(26), `${b.comparisons}, ${b.depth}`);
    }
}

module.exports = { quickSort };
