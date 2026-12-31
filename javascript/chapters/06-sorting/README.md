# Chapter 6: Sorting

Starts on book page 91.

| Section | Page |
|---|---|
| The Sorting Problem | 92 |
| Sorting with Comparisons | 97 |
| Sorting Without Comparisons | 112 |
| Inefficient Sorting Algorithms | 116 |

## Sorting with Comparisons

### Bubble sort: why it is O(n²)

Code (`bubble-sort.js`):

```js
const bubbleSort = (arr, from = 0, to = arr.length - 1) => {
    for (let j = to; j > from; j--) {
        for (let i = from; i < j; i++) {
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[1 + i]] = [arr[i + 1], arr[i]];
            }
        }
    }

    return arr;
}
```

It sorts the array in place, so the same array object is returned, already sorted.

#### The idea

Walk through the array comparing each pair of neighbours, `arr[i]` and `arr[i + 1]`. If they are in the wrong order, swap them. After one walk, the largest value has "bubbled" up to the end of the array, where it is in its final position. Repeat the walk over the part that is still unsorted, which is one element shorter each time.

| Part | What it does |
|---|---|
| `j` (outer loop) | The last index of the unsorted zone. It starts at `to` and goes down to `from + 1`. Everything to the right of `j` is already in place. |
| `i` (inner loop) | Walks from `from` up to `j - 1`, comparing the pair `(i, i + 1)`. |
| `arr[i] > arr[i + 1]` | The pair is in the wrong order. |
| `[arr[i], arr[1 + i]] = [arr[i + 1], arr[i]]` | Swap using destructuring: the right side builds a new array with the two values reversed, and the left side assigns them back, so no temporary variable is needed. |

Each pass places one value, the largest of the unsorted zone, at index `j`.

#### Traced runs

`[5, 2, 9, 1, 7]`:

```
start            [5, 2, 9, 1, 7]
pass 1 (j = 4)   [2, 5, 1, 7, 9]   9 has bubbled to the end
pass 2 (j = 3)   [2, 1, 5, 7, 9]   7 is in place
pass 3 (j = 2)   [1, 2, 5, 7, 9]   5 is in place
pass 4 (j = 1)   [1, 2, 5, 7, 9]   nothing to swap, done
```

`[2, 3, 4, 5, 1]`, where the smallest value starts at the end:

```
start            [2, 3, 4, 5, 1]
pass 1 (j = 4)   [2, 3, 4, 1, 5]   5 has bubbled to the end; 1 moved one place left
pass 2 (j = 3)   [2, 3, 1, 4, 5]   1 moved one place left again
pass 3 (j = 2)   [2, 1, 3, 4, 5]   and again
pass 4 (j = 1)   [1, 2, 3, 4, 5]   1 finally reaches the front
```

Big values travel to the right in one pass, but a small value moves left only one place per pass, so the `1` needs four passes. This is the weakness that shuttle sort (below) fixes with its backward pass: on this same array it finishes after one round.

#### Counting the comparisons

Count how many times `arr[i] > arr[i + 1]` runs for an array of n elements (`from = 0`, `to = n - 1`).

The outer loop starts at `j = n - 1` and counts down to 1. Each value of `j` is one pass. The inner loop for that pass runs `i` from 0 to `j - 1`, so it makes `j` comparisons.

| Pass | `j` | Comparisons in the inner loop |
|---|---|---|
| 1 | n − 1 | n − 1 |
| 2 | n − 2 | n − 2 |
| 3 | n − 3 | n − 3 |
| … | … | … |
| last | 1 | 1 |

$$(n-1) + (n-2) + \dots + 2 + 1 = \frac{n(n-1)}{2} = \frac{n^2 - n}{2}$$

For example, with n = 5 the passes make 4 + 3 + 2 + 1 = 10 comparisons, which is 5 · 4 / 2.

#### From that count to O(n²)

In big-O notation you keep only the fastest-growing term and drop constants:

$$\frac{n^2 - n}{2} \;\to\; \frac{n^2}{2} \;\to\; n^2$$

- The `− n` is small next to `n²` for large n, so it is dropped.
- The factor ½ is a constant, so it is dropped too.

That leaves O(n²), the same as O(n · n).

Intuition: two nested loops, each going through about n elements, give about n × n steps. The exact sum shows the real number is about half of that, which does not change the big-O.

#### Same cost in every case

The code has no "stop if nothing was swapped" check, so the loops always run in full. The number of comparisons is always n(n − 1)/2, whether the array is sorted, reversed or random: best, average and worst case are all O(n²) for comparisons.

What changes with the data is the number of swaps: 0 for a sorted array, n(n − 1)/2 for a reversed one.

Adding a `swapped` flag that ends the loop when a pass makes no swaps would make an already sorted array finish after one pass, in O(n). The worst case would stay O(n²).

#### In practice

| n | Comparisons n(n − 1)/2 |
|---|---|
| 10 | 45 |
| 100 | 4,950 |
| 1,000 | 499,500 |
| 10,000 | about 50 million |

Multiplying n by 10 multiplies the work by about 100. That is why bubble sort is fine for small examples but not for large data. The sum used above is the one in section 7 of [`MathPrimer.md`](../04-analyzing-algorithms/MathPrimer.md).

### Shuttle sort (cocktail shaker sort)

Bubble sort in both directions: one pass left to right, then one pass right to left, like a shuttle going back and forth.

Code (`shuttleSort.js`):

```js
const shuttleSort = (arr, from = 0, to = arr.length - 1) => {
    let f = from;
    let t = to;

    while (f < t) {
        for (let i = f; i <= t - 1; i++) {
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[1 + i]] = [arr[i + 1], arr[i]];
            }
        }

        t--;

        for (let i = t - 1; i >= f; i--) {
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[1 + i]] = [arr[i + 1], arr[i]];
            }
        }

        f++;
    }

    return arr;
}
```

#### The idea

Bubble sort moves big values to the right quickly, but small values to the left only one place per pass. A small value at the far right, like the `1` in `[2, 3, 4, 5, 1]`, needs n − 1 passes to reach the front.

Shuttle sort adds a backward pass. It carries the smallest remaining value to the left in one sweep, the same way the forward pass carries the largest value to the right.

| Part | What it does |
|---|---|
| `f`, `t` | The boundaries of the part of the array not yet sorted. |
| Forward loop | Compares neighbours left to right. The largest value in `f..t` ends up at index `t`. |
| `t--` | That value is in its final position, so the unsorted zone shrinks from the right. |
| Backward loop | Compares neighbours right to left, from `t - 1` down to `f`. The smallest value in `f..t` ends up at index `f`. |
| `f++` | The smallest value is in place, so the unsorted zone shrinks from the left. |
| `while (f < t)` | Repeat until fewer than two elements remain unsorted. |

Each round places two values, one at each end.

#### Traced runs

`[5, 2, 9, 1, 7]`:

```
start        [5, 2, 9, 1, 7]
round 1 →    [2, 5, 1, 7, 9]   9 has moved to the end
round 1 ←    [1, 2, 5, 7, 9]   1 has moved to the front
round 2 →    [1, 2, 5, 7, 9]   nothing to swap, 7 already in place
round 2 ←    [1, 2, 5, 7, 9]   done (f and t have met)
```

`[2, 3, 4, 5, 1]`, the case where it beats bubble sort:

```
start        [2, 3, 4, 5, 1]
round 1 →    [2, 3, 4, 1, 5]   5 has moved to the end
round 1 ←    [1, 2, 3, 4, 5]   the backward pass carries 1 all the way to the front
```

Sorted after one round. Bubble sort would need four passes.

#### Why `t - 1` in the backward loop

Each comparison looks at `arr[i]` and `arr[i + 1]`, so for `i + 1` to stay inside the unsorted zone, `i` must be at most `t - 1`.

The `t--` just before the backward loop has already run. The forward pass put the largest value at the old `t`, so after `t--` the value of `t` is the last index that is still unsorted. The last pair to compare inside the zone is `(t - 1, t)`, so the backward loop starts at `i = t - 1` and walks left.

After the forward pass on `[5, 2, 9, 1, 7]`:

```
index:   0  1  2  3  4
array: [ 2, 5, 1, 7, 9 ]
                     ↑
        9 is final (old t = 4); after t--, t = 3
```

- Starting at `i = t - 1 = 2`, the first comparison is `(1, 7)`, inside the unsorted zone.
- Starting at `i = t = 3` would compare `(7, 9)`. The 9 is already placed and is the largest value, so this comparison can never swap. It is wasted work.

The forward loop has the same shape: `i <= t - 1`. Before `t--`, `t` is the last unsorted index, so the last pair is `(t - 1, t)`.

| | Forward loop | Backward loop |
|---|---|---|
| `t` at that moment | not yet decremented | already decremented |
| Range of `i` | `f` up to `t - 1` | `t - 1` down to `f` |
| Last pair compared | `(t - 1, t)` | `(f, f + 1)` |

#### Cost

Each round makes about 2 · (size of the unsorted zone) comparisons, and the zone shrinks by 2 per round. The total is still about n²/2 comparisons, so shuttle sort is **O(n²)**, the same as bubble sort. The advantage is fewer passes on data where small values sit at the end, but the big-O does not change.

Like `bubbleSort`, it has no early exit when nothing was swapped, so the best case is also O(n²). It is stable: it only swaps neighbours when `arr[i] > arr[i + 1]`, so equal values never pass each other.

### Selection sort

Find the smallest value in the unsorted part, swap it into place, and repeat.

Code (`selectionSort.js`):

```js
const selectionSort = (arr, from = 0, to = arr.length - 1) => {
    for (let i = from; i < to; i++) {
        let m = i;
        for (let j = i + 1; j <= to; j++) {
            if (arr[m] > arr[j]) {
                m = j;
            }
        }

        if (m !== i) {
            [arr[i], arr[m]] = [arr[m], arr[i]];
        }
    }

    return arr;
};
```

#### The idea

At step `i`, everything before index `i` is already sorted and in its final place. Scan the rest of the array (`i + 1` to `to`) to find the position `m` of the smallest value, then swap it into index `i`. After the swap, the sorted part is one element longer.

| Part | What it does |
|---|---|
| `i` (outer loop) | The next index to fill. Everything before it is final. |
| `m` | The index of the smallest value found so far in `i..to`. It starts at `i`. |
| `j` (inner loop) | Scans the rest of the array, from `i + 1` to `to`. |
| `arr[m] > arr[j]` | A smaller value was found, so remember its position: `m = j`. |
| `if (m !== i)` | Swap only if the smallest value is not already at `i`, to avoid a pointless swap. |
| `i < to` | The last element needs no step of its own: when only one is left, it is already in place. |

Unlike bubble sort, the inner loop only *remembers* a position. The swap happens once per step, after the scan.

#### Traced runs

`[5, 2, 9, 1, 7]`:

```
start     [5, 2, 9, 1, 7]
step i=0  [1, 2, 9, 5, 7]   smallest is 1 (index 3), swap with index 0
step i=1  [1, 2, 9, 5, 7]   smallest is 2 (index 1), already in place, no swap
step i=2  [1, 2, 5, 9, 7]   smallest is 5 (index 3), swap with index 2
step i=3  [1, 2, 5, 7, 9]   smallest is 7 (index 4), swap with index 3
```

`[2, 3, 4, 5, 1]`, where the smallest value starts at the end:

```
start     [2, 3, 4, 5, 1]
step i=0  [1, 3, 4, 5, 2]   smallest is 1 (index 4), swap with index 0
step i=1  [1, 2, 4, 5, 3]   smallest is 2 (index 4), swap with index 1
step i=2  [1, 2, 3, 5, 4]   smallest is 3 (index 4), swap with index 2
step i=3  [1, 2, 3, 4, 5]   smallest is 4 (index 4), swap with index 3
```

The first step brings the `1` to the front in one swap (shuttle sort does the same with its backward pass), but the swap sends the `2` to the far end, so the array needs all four steps. Selection sort takes the same number of steps whatever the data looks like.

#### Cost

Step `i` scans the `n - 1 - i` elements after it, so the comparisons are again

$$(n-1) + (n-2) + \dots + 2 + 1 = \frac{n(n-1)}{2}$$

so selection sort is **O(n²)**. The comparisons are the same for every input (there is no early exit): for n = 5 it makes 10 comparisons for a sorted, a reversed and a random array.

What is different is the number of swaps: at most one per step, so at most n − 1 swaps, and O(n) swaps against O(n²) for bubble sort. Counted for n = 5:

| Input | Comparisons | Swaps |
|---|---|---|
| `[1, 2, 3, 4, 5]` (sorted) | 10 | 0 |
| `[5, 2, 9, 1, 7]` (random) | 10 | 3 |
| `[5, 4, 3, 2, 1]` (reversed) | 10 | 2 |

This makes selection sort useful when writing to the array is expensive and reading is cheap.

#### Not stable

Selection sort is not stable: the long-distance swap can move an element past an equal one. Sorting `3a, 3b, 1` by number:

```
start         3a  3b  1
step i=0      1   3b  3a    the swap sends 3a past 3b
result        1   3b  3a    the two 3s are now in the opposite order
```

Bubble sort and shuttle sort only swap neighbours, so they keep equal values in their original order.

### Insertion sort

Like sorting a hand of playing cards: pick up the next card and slide it left into its place among the cards you already hold.

Code (`insertion-sort.js`):

```js
const insertionSort = (arr, from = 0, to = arr.length - 1) => {
    for (let i = from + 1; i <= to; i++) {
        for (let j = i; j > from && arr[j - 1] > arr[j]; j--) {
            [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
        }
    }

    return arr;
}
```

#### The idea

The array is split in two parts:

- The left part, `from..i-1`, is the sorted hand.
- The right part, `i..to`, is the cards still on the table.

At each step take the next card, `arr[i]`, and slide it left, swapping with its left neighbour, until the neighbour is not bigger. Everything to its left is already sorted, so the card is then in the right place.

| Part | What it does |
|---|---|
| `i` starts at `from + 1` | A single element (`arr[from]`) is already a sorted hand, so start with the second one. |
| `i++` (outer loop) | Picks the next card, moving left to right. |
| `j = i` | The current position of the card being moved. |
| `j--` (inner loop) | Slides the card back to the left, one place per swap, through the sorted hand. |
| `arr[j - 1] > arr[j]` | The left neighbour is bigger, so the card is in the wrong place. |
| `j > from` | Stop at the left end of the range. |

The two loops go in opposite directions: the outer loop picks cards left to right (`i++`), and the inner loop slides the picked card right to left (`j--`), because the sorted hand is on its left.

#### The sorted hand grows by one card per pass

Before the loop starts, the hand is the first element. After the pass for `i`, the first `i + 1` elements are sorted among themselves.

| After the pass for | Sorted hand | Elements in it |
|---|---|---|
| (before the loop) | `arr[0..0]` | 1 |
| `i = 1` | `arr[0..1]` | 2 |
| `i = 2` | `arr[0..2]` | 3 |
| … | … | … |
| `i = n − 1` | `arr[0..n−1]` | n (the whole array) |

That is the invariant that makes it correct: before each pass the hand is sorted, and the pass keeps it sorted while inserting one more card. The cards in the hand are *not* necessarily in their final positions yet: a later small value can still be inserted in the middle and push them right. (In selection sort the sorted part is final.)

#### Traced runs

`[5, 2, 9, 1, 7]`, showing the sorted hand and the cards still on the table:

```
start        [5, 2, 9, 1, 7]
i=1 (2)      [2, 5]          [9, 1, 7]   1 swap     the 2 slides left past 5
i=2 (9)      [2, 5, 9]       [1, 7]      0 swaps    9 is already bigger than 5
i=3 (1)      [1, 2, 5, 9]    [7]         3 swaps    the 1 slides left past 9, 5 and 2
i=4 (7)      [1, 2, 5, 7, 9] []          1 swap     the 7 slides left past 9
```

`[2, 3, 4, 5, 1]`, where the smallest value starts at the end:

```
i=1 (3)      [2, 3]          [4, 5, 1]   0 swaps
i=2 (4)      [2, 3, 4]       [5, 1]      0 swaps
i=3 (5)      [2, 3, 4, 5]    [1]         0 swaps
i=4 (1)      [1, 2, 3, 4, 5] []          4 swaps    the 1 slides all the way to the front
```

The first three steps do nothing and the last one does all the work.

The slide of the `1` at `i = 3` in `[2, 5, 9, 1, 7]`:

```
j = 3:  [2, 5, 9, 1, 7]   arr[2] = 9 > 1  → swap → [2, 5, 1, 9, 7]
j = 2:  [2, 5, 1, 9, 7]   arr[1] = 5 > 1  → swap → [2, 1, 5, 9, 7]
j = 1:  [2, 1, 5, 9, 7]   arr[0] = 2 > 1  → swap → [1, 2, 5, 9, 7]
j = 0:  stop (j > from fails): the card is at the front
```

#### Cost

The work depends on the data, because the inner loop stops as soon as the card is in place. Counted for n = 5:

| Input | Comparisons | Swaps |
|---|---|---|
| `[1, 2, 3, 4, 5]` (sorted) | 4 | 0 |
| `[5, 2, 9, 1, 7]` (random) | 7 | 5 |
| `[5, 4, 3, 2, 1]` (reversed) | 10 | 10 |

- **Best case, already sorted:** each card needs one comparison and no swap, so it is **O(n)**.
- **Worst case, reversed:** each card slides all the way left, so the comparisons are 1 + 2 + … + (n − 1) = n(n − 1)/2, which is **O(n²)**.
- **Average case:** also O(n²), about half the worst case.

It is also **stable**: it swaps only when the left neighbour is strictly bigger, so equal values never pass each other. It works well on arrays that are already nearly sorted, because each card then slides only a short way.

| | Bubble | Shuttle | Selection | Insertion |
|---|---|---|---|---|
| Comparisons on sorted input | n(n − 1)/2 | n(n − 1)/2 | n(n − 1)/2 | n − 1 |
| Worst case | O(n²) | O(n²) | O(n²) | O(n²) |
| Swaps (worst case) | O(n²) | O(n²) | at most n − 1 | O(n²) |
| Stable | yes | yes | no | yes |

### Insertion sort, optimized (shift instead of swap)

Same algorithm and same result as insertion sort. The only change is how the card moves left: pick it up once, shift the bigger values right, and put the card down once at the end.

Code (`insertion-sort-optimized.js`):

```js
const insertionSortOptimized = (arr, from = 0, to = arr.length - 1) => {
    for (let i = from + 1; i <= to; i++) {
        const temp = arr[i];
        let j;

        for (j = i; j >= from + 1 && arr[j - 1] > temp; j -= 1) {
            arr[j] = arr[j - 1];
        }
        arr[j] = temp;
    }

    return arr;
};
```

The inner loop is written as `j >= from + 1` and `j -= 1` (instead of `j > from` and `j--`) on purpose. The `1` is the distance between the card and the neighbour it is compared with, and it appears four times: the first card to pick (`i = from + 1`), the stop test (`j >= from + 1`), the neighbour (`arr[j - 1]`, `arr[j] = arr[j - 1]`), and the step (`j -= 1`). Both forms mean exactly the same thing (`j >= from + 1` is `j > from` for whole numbers). The long form just makes the `1` visible, which is what lets [shell sort](#shell-sort-the-same-loop-with-a-gap) reuse this loop (see the end of this section).

#### The change

Original: every step of the slide swaps the card with its left neighbour.

```js
for (let j = i; j > from && arr[j - 1] > arr[j]; j--) {
    [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];     // 2 writes per step
}
```

Optimized: hold the card in `temp`, shift each bigger value one place right, then write the card into the gap.

```js
const temp = arr[i];                                  // pick the card up
let j;
for (j = i; j >= from + 1 && arr[j - 1] > temp; j -= 1) {
    arr[j] = arr[j - 1];                              // 1 write per step
}
arr[j] = temp;                                        // put the card down in the gap
```

Like sorting a hand of cards: you don't swap the new card with each neighbour. You hold it in your fingers, slide the bigger cards one place right, and drop it into the gap.

| Part | Why |
|---|---|
| `temp = arr[i]` | When `arr[j]` is overwritten with `arr[j - 1]`, the card that was at `arr[i]` would be lost. `temp` keeps it. |
| `arr[j - 1] > temp` | The comparison uses `temp`, because `arr[j]` no longer holds the card. |
| `j >= from + 1` | Stop at the left end of the range: `arr[j - 1]` must still be inside the range, so `j` cannot go below `from + 1`. |
| `j -= 1` | Move one place left, to the next neighbour. |
| `let j;` before the loop | `arr[j] = temp` runs after the loop, so `j` must be visible there. When the loop stops, `j` is the index of the gap. |
| `arr[j] = temp` | Overwrites the leftover copy and puts the card in its place. |

#### Traced slide

The `1` at `i = 3` in `[2, 5, 9, 1, 7]`:

```
temp = 1                          [2, 5, 9, 1, 7]   the card is held in temp
j = 3: 9 > 1, shift 9 right       [2, 5, 9, 9, 7]
j = 2: 5 > 1, shift 5 right       [2, 5, 5, 9, 7]
j = 1: 2 > 1, shift 2 right       [2, 2, 5, 9, 7]
j = 0: loop ends (j >= from + 1 fails)
arr[0] = temp                     [1, 2, 5, 9, 7]   the card is dropped into the gap
```

The array briefly holds duplicates (`9, 9`, then `5, 5`, ...). That is fine: `temp` still has the original value, and the last line overwrites the leftover copy.

#### Full trace of `[5, 2, 9, 1, 7]`

```
start: [5, 2, 9, 1, 7]

i = 1: temp = 2

array: [5, 2, 9, 1, 7]
j = 1: arr[0] = 5 > 2  → shift 5 right       [5, 5, 9, 1, 7]
j = 0: loop ends, because j >= from + 1 is false
arr[0] = 2                                   [2, 5, 9, 1, 7]
The 2 went to the front, and the sorted hand is [2, 5].

i = 2: temp = 9

array: [2, 5, 9, 1, 7]
j = 2: arr[1] = 5 > 9 is false → loop ends at once, nothing shifts
arr[2] = 9                                   [2, 5, 9, 1, 7]
The 9 is already bigger than everything to its left, so it is put back where it was. The hand is [2, 5, 9].

i = 3: temp = 1

array: [2, 5, 9, 1, 7]
j = 3: arr[2] = 9 > 1  → shift 9 right       [2, 5, 9, 9, 7]
j = 2: arr[1] = 5 > 1  → shift 5 right       [2, 5, 5, 9, 7]
j = 1: arr[0] = 2 > 1  → shift 2 right       [2, 2, 5, 9, 7]
j = 0: loop ends, because j >= from + 1 is false
arr[0] = 1                                   [1, 2, 5, 9, 7]
The 1 went all the way to the front. The hand is [1, 2, 5, 9].

i = 4: temp = 7

array: [1, 2, 5, 9, 7]
j = 4: arr[3] = 9 > 7  → shift 9 right       [1, 2, 5, 9, 9]
j = 3: arr[2] = 5 > 7 is false → loop ends
arr[3] = 7                                   [1, 2, 5, 7, 9]
The 7 stopped after the 5 and went in front of the 9.
```

| i | `temp` | Shifts | Final `j` | Hand after the step |
|---|---|---|---|---|
| 1 | 2 | 1 | 0 | `[2, 5]` |
| 2 | 9 | 0 | 2 | `[2, 5, 9]` |
| 3 | 1 | 3 | 0 | `[1, 2, 5, 9]` |
| 4 | 7 | 1 | 3 | `[1, 2, 5, 7, 9]` |

#### What it saves

A swap is two writes, and the destructuring also builds a temporary two-element array. A shift is one write, plus one final write per card. Array writes counted for n = 5:

| Input | Original (swaps, 2 writes each) | Optimized (shifts + 1 final write per card) |
|---|---|---|
| `[1, 2, 3, 4, 5]` sorted | 0 | 4 |
| `[5, 2, 9, 1, 7]` random | 10 | 9 |
| `[5, 4, 3, 2, 1]` reversed | 20 | 14 |

The results are identical. The larger the slides, the more it saves: roughly half the writes in the worst case. On an already sorted array it does slightly more, since each card is still written back to the same place.

#### What stays the same

- The comparisons and the number of moves are the same, so the cost is still O(n) at best and O(n²) at worst. The optimization changes the constant factor, not the big-O.
- It is still stable: it shifts only values strictly bigger than `temp` (`>`), so an equal value is never moved past the card.
- The number of shifts equals the number of **inversions** (pairs of values in the wrong order). In `[5, 2, 9, 1, 7]` they are (5, 2), (5, 1), (2, 1), (9, 1) and (9, 7): 5 inversions, 5 shifts. Each shift moves one value past one other value, so insertion sort needs at least one move per inversion. A reversed array has n(n − 1)/2 inversions, which is why the worst case stays O(n²) however cheap each move is, and why nearly sorted input is fast.
- To reduce the number of moves you need a different approach: shell sort (insertion sort with large gaps) or the O(n log n) divide-and-conquer sorts. Binary search can find the insertion point with fewer comparisons, but the array still has to shift every value after it, so the number of moves does not change.

#### Shell sort: the same loop with a gap

Because every `1` in the inner loop means "distance to the neighbour", replacing it with a variable `gap` gives shell sort (`shell-sort.js`):

| `insertion-sort-optimized.js` | `shell-sort.js` |
|---|---|
| `for (let i = from + 1; …)` | `for (let i = from + gap; …)` |
| `j >= from + 1 && arr[j - 1] > temp` | `j >= from + gap && arr[j - gap] > temp` |
| `arr[j] = arr[j - 1]` | `arr[j] = arr[j - gap]` |
| `j -= 1` | `j -= gap` |

Insertion sort is shell sort with `gap = 1`. Shell sort runs this loop several times with gaps such as 4 and then 1, so far-away elements travel long distances in a single shift, and the final `gap = 1` pass has little left to do.

### Comb sort

Bubble sort with a gap: compare elements that are far apart first, and shrink the gap each round until it reaches 1.

Code (`comb-sort.js`):

```js
const { bubbleSort } = require("./bubble-sort");

const combSort = (arr, from = 0, to = arr.length - 1) => {
    const SHRINK_FACTOR = 1.3;

    let gap = to - from + 1;
    for (;;) {
        gap = Math.floor(gap / SHRINK_FACTOR);
        if (gap <= 1) {
            return bubbleSort(arr, from, to)
        }

        for (let i = from; i <= to - gap; i++) {
            if (arr[i] > arr[i + gap]) {
                [arr[i], arr[i + gap]] = [arr[i + gap], arr[i]];
            }
        }
    }
}
```

#### The idea

Bubble sort only compares neighbours (a gap of 1). That makes it slow for **turtles**, small values near the end of the array, because each one moves left only one place per pass. Think of `[2, 3, 4, 5, 1]`, where the `1` needs four passes.

Comb sort compares elements that are far apart. It starts with a large gap and shrinks it each round. The big jumps move the turtles to the front quickly. When the gap is down to 1, the array is almost sorted, so a final bubble sort finishes with very little work.

| Part | What it does |
|---|---|
| `gap` | The distance between the two elements compared. It starts as the size of the range. |
| `SHRINK_FACTOR = 1.3` | Divides the gap each round. 1.3 is the usual choice, found by experiment. A factor much smaller makes many more rounds, and a much larger one leaves the array less ordered. |
| `Math.floor` | The gap is shrunk by division, so it must be rounded back to a whole number. |
| `i <= to - gap` | `i + gap` must stay inside the range, so `to - gap` is the last value `i` takes. |
| `arr[i] > arr[i + gap]` and the swap | Compare and swap the same pair, `i` and `i + gap`. |
| `gap <= 1` | The shrinking is over: finish with a plain bubble sort over the range. |

#### Where `to - from + 1` comes from

`to` is the index of the last element, not a count, so `+ 1` turns the index range back into a number of elements. Both ends are included:

```
number of elements = to - from + 1
```

For `[5, 2, 9, 1, 7, 3, 8, 4]` the indexes run 0 to 7: `to - from` = 7 is the distance between the two indexes, and `to - from + 1` = 8 is the number of elements (indexes 0 to 7). Like the posts of a fence: 7 gaps between posts means 8 posts.

It also works for a partial range: for `combSort(arr, 1, 4)` it is `4 - 1 + 1 = 4`, the size of the range being sorted, not the length of the whole array. With the defaults, `to = arr.length - 1`, so `to - from + 1 = (arr.length - 1) - 0 + 1 = arr.length`: the `+ 1` cancels the `- 1` in the default.

#### Traced run: `combSort([5, 2, 9, 1, 7, 3, 8, 4])`

Here `from = 0` and `to = 7`, and the starting gap is `to - from + 1 = 8`. The loop `for (let i = from; i <= to - gap; i++)` runs for every `i` from 0 up to `to - gap`, so `to - gap` is the **last value `i` takes** in a round: the largest `i` for which `i + gap` is still inside the array.

```
start: [5, 2, 9, 1, 7, 3, 8, 4]    gap = 8 (the size of the range)
```

Round 1: gap = ⌊8 / 1.3⌋ = 6, `to - gap` = 7 − 6 = **1**. `i` runs 0 and 1. The last pair is `arr[1]` and `arr[7]`.

```
i=0: arr[0]=5 vs arr[6]=8   ok
i=1: arr[1]=2 vs arr[7]=4   ok
→ [5, 2, 9, 1, 7, 3, 8, 4]   (no swaps)
```

Round 2: gap = ⌊6 / 1.3⌋ = 4, `to - gap` = 7 − 4 = **3**. `i` runs 0 to 3. The last pair is `arr[3]` and `arr[7]`.

```
i=0: arr[0]=5 vs arr[4]=7   ok
i=1: arr[1]=2 vs arr[5]=3   ok
i=2: arr[2]=9 vs arr[6]=8   9 > 8 → swap   [5, 2, 8, 1, 7, 3, 9, 4]
i=3: arr[3]=1 vs arr[7]=4   ok
→ [5, 2, 8, 1, 7, 3, 9, 4]
```

Round 3: gap = ⌊4 / 1.3⌋ = 3, `to - gap` = 7 − 3 = **4**. `i` runs 0 to 4. The last pair is `arr[4]` and `arr[7]`.

```
i=0: arr[0]=5 vs arr[3]=1   5 > 1 → swap   [1, 2, 8, 5, 7, 3, 9, 4]
i=1: arr[1]=2 vs arr[4]=7   ok
i=2: arr[2]=8 vs arr[5]=3   8 > 3 → swap   [1, 2, 3, 5, 7, 8, 9, 4]
i=3: arr[3]=5 vs arr[6]=9   ok
i=4: arr[4]=7 vs arr[7]=4   7 > 4 → swap   [1, 2, 3, 5, 4, 8, 9, 7]
→ [1, 2, 3, 5, 4, 8, 9, 7]
```

The `1` jumped from index 3 to index 0 in a single swap. Bubble sort would need three passes.

Round 4: gap = ⌊3 / 1.3⌋ = 2, `to - gap` = 7 − 2 = **5**. `i` runs 0 to 5. The last pair is `arr[5]` and `arr[7]`.

```
i=0: 1 vs 3   ok
i=1: 2 vs 5   ok
i=2: 3 vs 4   ok
i=3: 5 vs 8   ok
i=4: 4 vs 9   ok
i=5: arr[5]=8 vs arr[7]=7   8 > 7 → swap   [1, 2, 3, 5, 4, 7, 9, 8]
→ [1, 2, 3, 5, 4, 7, 9, 8]
```

Round 5: gap = ⌊2 / 1.3⌋ = 1. `gap <= 1`, so the loop with `to - gap` is skipped. Instead `bubbleSort(arr, 0, 7)` runs on `[1, 2, 3, 5, 4, 7, 9, 8]`, makes 2 swaps (5 and 4, then 9 and 8) and returns:

```
[1, 2, 3, 4, 5, 7, 8, 9]
```

| Round | gap | `to - gap` (last `i`) | Values of `i` | Last pair `(i, i + gap)` | Comparisons | Swaps |
|---|---|---|---|---|---|---|
| 1 | 6 | 7 − 6 = **1** | 0, 1 | (1, 7) | 2 | 0 |
| 2 | 4 | 7 − 4 = **3** | 0 to 3 | (3, 7) | 4 | 1 |
| 3 | 3 | 7 − 3 = **4** | 0 to 4 | (4, 7) | 5 | 3 |
| 4 | 2 | 7 − 2 = **5** | 0 to 5 | (5, 7) | 6 | 1 |
| 5 | 1 | not used | bubble sort | | | 2 |

The second index of the last pair is always 7, which is `to`: the loop ends exactly when `i + gap` would pass the end of the range. One more step would read `arr[8]`, which does not exist. The number of comparisons in a round is `(to - gap) - from + 1`, so it grows as the gap shrinks: 2, 4, 5, 6.

The early rounds are cheap and make long moves. The late rounds are more thorough but find an array that is already almost in order: when the gap reaches 1, only 5/4 and 9/8 were out of place.

The gap sequence depends only on the size: 6, 4, 3, 2, 1 for 8 elements, and 9, 6, 4, 3, 2, 1 for 12 elements.

#### Why the swap must use `i + gap`

The comparison is `arr[i] > arr[i + gap]`, so the swap must move that same pair. If the swap used `arr[i + 1]` instead, it would swap neighbours and the comb rounds would not do their job. The result would still come out sorted, because the final `bubbleSort` always finishes the job, which makes the mistake hard to notice. The difference shows in how much work is left for the final bubble sort, measured on a 30-element array that is mostly in order:

| Version | Swaps in the comb rounds | Swaps left for the final bubble sort |
|---|---|---|
| Plain bubble sort only | n/a | 70 |
| Comb, swapping `i` and `i + gap` | 24 | 10 |
| Comb, swapping `i` and `i + 1` (wrong) | 28 | 64 |

#### Why bubble sort takes over at gap 1

A comb pass with gap 1 is a bubble sort pass, because both compare neighbours. The call to `bubbleSort` is what keeps running those neighbour passes until the array is sorted. The code cannot keep shrinking the gap:

```
gap 2 → ⌊2 / 1.3⌋ = 1
gap 1 → ⌊1 / 1.3⌋ = 0
```

A gap of 0 compares `arr[i]` with `arr[i + 0]`, itself, so `arr[i] > arr[i]` is never true. No swap ever happens, and since the outer loop is `for (;;)`, the program would loop forever.

One gap-1 pass is also not enough. A pass fixes one value moving right, but a small value near the end moves only one place left. Measured on 5000 random arrays, a comb sort that stops after its first gap-1 pass left about 21% of them unsorted (1046 of 5000). For example:

```
[2, 3, 4, 5, 1]  → one gap-1 pass →  [2, 3, 4, 1, 5]   (not sorted)
```

The array is sorted only when every neighbouring pair is in order, and only gap 1 can check that. So the last stage has to repeat gap-1 passes until nothing moves. `bubbleSort` does this: up to `n - 1` passes, each ending one position earlier, which guarantees a sorted array. By then the earlier rounds have moved everything close to its place, so those passes find very little to do.

Comb sort can also be written without `bubbleSort`: use `gap = Math.max(1, Math.floor(gap / 1.3))` and repeat passes until the gap is 1 and a pass makes no swaps. That version was right on all 5000 random arrays too. The two versions differ only in organisation:

| | This version | Pure comb sort |
|---|---|---|
| Last stage | calls `bubbleSort` (at most n − 1 gap-1 passes) | repeats gap-1 passes until one has no swaps |
| Extra variable | none | a `swapped` flag |
| Code | shorter, reuses `bubbleSort` | self-contained |

`bubbleSort` has no "stop when nothing moved" check, so it always makes all its passes, even when the array is already sorted after the first one. That is the price of reusing it as it is.

#### Edge cases

With 0 or 1 elements, `gap` is 0 after the first division. The check `gap <= 1` (rather than `gap === 1`) sends those arrays straight to `bubbleSort`, which returns them unchanged. With `gap === 1` the loop would never end, because a gap of 0 never equals 1.

#### Cost

- **Typical case:** much faster than bubble sort in practice, with an average running time close to O(n log n).
- **Worst case:** O(n²). A bad input can still leave much work for the last bubble sort stage.
- **Memory:** sorts in place, with no extra array.
- **Stability:** not stable. Swaps over a gap can move a value past an equal one, as in selection sort.
- **Related:** shell sort uses the same gap idea with insertion sort in place of the plain comparisons, and a fixed gap sequence. Comb sort divides the gap by 1.3 each round.

### Quick sort

Divide and conquer: pick one element (the **pivot**), rearrange the range so that smaller values are on its left and the others on its right, then sort each side the same way. After the rearrangement (the **partition**) the pivot is in its final sorted position. There is no merge step: when the recursion finishes, the array is already sorted.

Code (`quick-sort.js`):

```js
const quickSort = (arr, left = 0, right = arr.length - 1) => {
    if (left < right) {
        const pivot = arr[right];

        let p = left;
        for (let j = left; j < right; j++) {
            if (pivot > arr[j]) {
                [arr[p], arr[j]] = [arr[j], arr[p]];
                p++;
            }
        }
        [arr[p], arr[right]] = [arr[right], arr[p]];

        quickSort(arr, left, p - 1);
        quickSort(arr, p + 1, right)
    }

    return arr;
}
```

#### The idea

| Part | What it does |
|---|---|
| `left < right` | Base case. A range of 0 or 1 elements is already sorted. |
| `pivot = arr[right]` | The pivot is always the last element of the range. |
| `p` | The boundary between the two groups: the first position of the "not smaller than the pivot" group. |
| `j` | Scans the range from `left` up to (not including) `right`, so each element is looked at once and the pivot is not compared with itself. |
| `pivot > arr[j]` | `arr[j]` is smaller, so it belongs in the left group. |
| swap `arr[p]` and `arr[j]`, then `p++` | Moves the small value to the end of the left group and grows that group by one. |
| last swap `arr[p]` and `arr[right]` | Puts the pivot between the two groups, at its final position. |
| `quickSort(arr, left, p - 1)` and `quickSort(arr, p + 1, right)` | Sort each side. The pivot at `p` is not included, because it is already in place. |

While the loop runs, the range looks like this:

```
left ........ p-1 | p ........ j-1 | j ........ right-1 | right
 smaller than     | pivot or bigger |  not looked at yet  | pivot
 the pivot        |                 |                     |
```

- If `arr[j]` is **smaller**, it is swapped with `arr[p]` (the first element of the bigger group). The small value joins the left group, the bigger value moves to position `j` (still inside the bigger group), and `p` moves one place right.
- If `arr[j]` is **not smaller**, nothing moves. The bigger group just grows by one, because `j` moves on and `p` stays.
- If `p === j` (no bigger element seen yet), the swap exchanges an element with itself and changes nothing.

#### Traced partition: `qs(0, 7)` on `[34, 12, 22, 9, 4, 60, 56, 14]`

`pivot = arr[7] = 14`, `p = 0`. The loop runs `j = 0` to `6`, which is the whole range except the pivot.

| j | `arr[j]` | `14 > arr[j]`? | action | p after | array after |
|---|---|---|---|---|---|
| 0 | 34 | no | skip | 0 | `[34, 12, 22, 9, 4, 60, 56, 14]` |
| 1 | 12 | yes | swap `arr[0]` and `arr[1]` | 1 | `[12, 34, 22, 9, 4, 60, 56, 14]` |
| 2 | 22 | no | skip | 1 | unchanged |
| 3 | 9 | yes | swap `arr[1]` and `arr[3]` | 2 | `[12, 9, 22, 34, 4, 60, 56, 14]` |
| 4 | 4 | yes | swap `arr[2]` and `arr[4]` | 3 | `[12, 9, 4, 34, 22, 60, 56, 14]` |
| 5 | 60 | no | skip | 3 | unchanged |
| 6 | 56 | no | skip | 3 | unchanged |

After the loop `p = 3`. The last swap, `arr[3]` and `arr[7]`, puts the pivot in place:

```
[12, 9, 4, 34, 22, 60, 56, 14]
 → [12, 9, 4, 14, 22, 60, 56, 34]
```

The groups at three moments:

```
j=1 done (p=1):   [12 | 34  22  9  4  60  56 | 14]
j=4 done (p=3):   [12  9  4 | 34  22  60  56 | 14]
after final swap: [12  9  4 | 14 | 22  60  56  34]
```

- The pivot 14 is in its final position (index 3). Three values are smaller (12, 9, 4) and four are bigger, so it is the 4th smallest, which is index 3 in the sorted array. It never moves again.
- Neither side is sorted yet. Each side is only guaranteed to be on the correct side of 14. The two recursive calls, `qs(0, 2)` and `qs(4, 7)`, sort them.
- This call made 7 comparisons (one per element except the pivot), 3 swaps in the loop and 1 final swap.

#### Detailed trace of `qs(0, 7)`

The same partition, one step of the loop at a time. `pivot = 14`, `p = 0`. `p` always points at the first element that is **not smaller** than the pivot, and everything to its left is smaller.

```
start:  [34, 12, 22,  9,  4, 60, 56, 14]     p = 0

j = 0:  arr[0] = 34,  14 > 34 is false  → skip
        nothing moves; the bigger group is [34]
        [34, 12, 22,  9,  4, 60, 56, 14]     p = 0

j = 1:  arr[1] = 12,  14 > 12 is true   → swap arr[p = 0] and arr[1], p++
        the small 12 goes to the front; the bigger 34 moves to position 1
        [12, 34, 22,  9,  4, 60, 56, 14]     p = 1

j = 2:  arr[2] = 22,  14 > 22 is false  → skip
        the bigger group is now [34, 22]
        [12, 34, 22,  9,  4, 60, 56, 14]     p = 1

j = 3:  arr[3] = 9,   14 > 9 is true    → swap arr[p = 1] and arr[3], p++
        the 9 joins the small group; the 34 moves to position 3
        [12,  9, 22, 34,  4, 60, 56, 14]     p = 2

j = 4:  arr[4] = 4,   14 > 4 is true    → swap arr[p = 2] and arr[4], p++
        the 4 joins the small group; the 22 moves to position 4
        [12,  9,  4, 34, 22, 60, 56, 14]     p = 3

j = 5:  arr[5] = 60,  14 > 60 is false  → skip
        [12,  9,  4, 34, 22, 60, 56, 14]     p = 3

j = 6:  arr[6] = 56,  14 > 56 is false  → skip
        [12,  9,  4, 34, 22, 60, 56, 14]     p = 3

loop ends: j = 7 is not < right (7), so the pivot is never compared with itself

last swap: arr[p = 3] and arr[right = 7]
        [12,  9,  4, 14, 22, 60, 56, 34]
```

- **The loop scans the whole range once.** `left = 0` and `right = 7`, so `j` goes 0 to 6: every element except the pivot, 7 comparisons.
- **A small value is swapped with `arr[p]`.** That is the first element of the bigger group, so the bigger group slides one place right (34, 22 shifted right as 9 and 4 were pulled in front).
- **A bigger value stays where it is.** `j` moves on and `p` stays, so the bigger group grows by one.
- **The last swap** moves the pivot to index 3 and sends the 34, which was at `arr[3]`, to the end of the range. That is fine because it belongs in the bigger group anyway.
- **The pivot 14 is now in its final position.** Three values are smaller (12, 9, 4) and four are bigger, so 14 is the 4th smallest, index 3 in the sorted array. It never moves again.
- **Neither side is sorted yet.** `[12, 9, 4]` and `[22, 60, 56, 34]` are only on the correct side of 14. The recursive calls `qs(0, 2)` and `qs(4, 7)` sort them.
- **Cost of this call:** 7 comparisons, 3 swaps in the loop, 1 final swap.

#### Traced run

Every call in the full sort of the same array (`qs(left, right)`):

```
qs(0,7) [34,12,22,9,4,60,56,14]  pivot=14
  pivot lands at 3 → [12,9,4,14,22,60,56,34]
  qs(0,2) [12,9,4]  pivot=4
    pivot lands at 0 → [4,9,12,14,22,60,56,34]
    qs(1,2) [9,12]  pivot=12
      pivot lands at 2 → [4,9,12,14,22,60,56,34]
  qs(4,7) [22,60,56,34]  pivot=34
    pivot lands at 5 → [4,9,12,14,22,34,56,60]
    qs(6,7) [56,60]  pivot=60
      pivot lands at 7 → [4,9,12,14,22,34,56,60]
```

The calls with 0 or 1 element hit the base case and do nothing. There are 11 calls in total (5 partitions and 6 base cases), and 14 comparisons (7 + 2 + 1 + 3 + 1).

```
                [34 12 22 9 4 60 56 14]    pivot 14
                 /                  \
           [12 9 4]                [22 60 56 34]    pivots 4 and 34
            /     \                 /          \
          []     [9 12]          [22]         [56 60]
                  pivot 12                     pivot 60
```

Result: `[4, 9, 12, 14, 22, 34, 56, 60]`.

#### Cost

| Case | Cost | When |
|---|---|---|
| Best / typical | O(n log n) | The pivot splits the range roughly in half. There are about log n levels, and each level reads every element about once. |
| Worst | O(n²) | The pivot is always the smallest or the biggest value, so one side is empty. The sizes go n, n − 1, n − 2, … |

- **Your pivot choice makes the worst case likely.** With the last element as the pivot, an already sorted or reversed array is the worst case. For `[1, 2, 3, 4, 5]` each call peels off one element and recurses on the other n − 1, which costs 4 + 3 + 2 + 1 = 10 comparisons.
- **Memory:** in place, no copy of the array. The recursion uses a call stack: O(log n) normally, O(n) in the worst case, so a very large sorted array can overflow the stack.
- **Stability:** not stable. The swaps jump over elements, so equal values can change their relative order.
- **Duplicates:** equal values are not smaller than the pivot, so they all go right. An array of all equal values behaves like the worst case.
- **Common fixes:** choose the pivot at random, or use the median of the first, middle and last elements. Sorted and reversed input then stop being special.

### Dual-pivot quick sort

Quick sort with **two** pivots. Ordinary (single-pivot) quick sort splits a range into 2 parts around one pivot. Dual-pivot splits it into **3** parts around two pivots, and the book notes it is usually faster (Java uses it for primitive types). The recursion idea is the same: partition, then sort the parts. Only the partition changes, and there are 3 recursive calls instead of 2.

```
| smaller than    | pivotLeft | between the   | pivotRight | bigger than      |
| pivotLeft       |           | two pivots    |            | pivotRight       |
```

Code (`dual-pivot.js`):

```js
const { insertionSort } = require("./insertion-sort");
const CUTOFF = 7;

const dualPivot = (arr, left = 0, right = arr.length - 1) => {
    if (left < right) {
        if (right - left < CUTOFF) {
            insertionSort(arr, left, right);
        } else {
            if (arr[left] > arr[right]) {
                [arr[left], arr[right]] = [arr[right], arr[left]];
            }
            const pivotLeft = arr[left];
            const pivotRight = arr[right];

            let ll = left + 1;
            let rr = right - 1;
            for (let mm = ll; mm <= rr; mm++) {
                if (pivotLeft > arr[mm]) {
                    [arr[mm], arr[ll]] = [arr[ll], arr[mm]];
                    ll++;
                } else if (arr[mm] > pivotRight) {
                    while (arr[rr] > pivotRight && mm < rr) {
                        rr--;
                    }
                    [arr[mm], arr[rr]] = [arr[rr], arr[mm]];
                    rr--;

                    if (pivotLeft > arr[mm]) {
                        [arr[mm], arr[ll]] = [arr[ll], arr[mm]];
                        ll++;
                    }
                }
            }
            ll--;
            rr++;
            [arr[left], arr[ll]] = [arr[ll], arr[left]];
            [arr[right], arr[rr]] = [arr[rr], arr[right]];

            dualPivot(arr, left, ll - 1);
            dualPivot(arr, ll + 1, rr - 1);
            dualPivot(arr, rr + 1, right);
        }
    }

    return arr;
};
```

#### The idea

| Step | What it does |
|---|---|
| `right - left < CUTOFF` | Hybrid: a range of 7 or fewer elements is finished by `insertionSort`. |
| `arr[left] > arr[right]` swap | Makes `pivotLeft` the smaller of the two pivots. |
| `pivotLeft`, `pivotRight` | The first and last elements of the range. They stay at the two ends during the partition and move only at the end. |
| `ll` | Start of the "between" zone. Everything from `left + 1` to `ll - 1` is smaller than `pivotLeft`. |
| `rr` | End of the "not looked at yet" zone. Everything from `rr + 1` to `right - 1` is bigger than `pivotRight`. |
| `mm` | The element being looked at. The loop ends when `mm` passes `rr`. |
| last two swaps | Put `pivotLeft` right after the left zone and `pivotRight` right before the right zone. |
| three recursive calls | Sort the left zone, the middle zone and the right zone. The pivots are in their final positions and are not part of any call. |

While the loop runs, the range has four zones:

```
left | left+1 .. ll-1 | ll .. mm-1 | mm .. rr   | rr+1 .. right-1 | right
  PL |  < pivotLeft   |  between   | not looked  |  > pivotRight   | PR
                                    at yet
```

For each `arr[mm]` one of three things happens:

| Case | Action |
|---|---|
| `pivotLeft > arr[mm]` | Swap it with `arr[ll]` (the first "between" element), then `ll++`. It joins the left zone. |
| `arr[mm] > pivotRight` | Move `rr` left past values that are already bigger than `pivotRight`. Swap `arr[mm]` with `arr[rr]`, then `rr--`. The value that arrives at `mm` has not been looked at yet, so if it is smaller than `pivotLeft`, it goes to the left zone like the first case. |
| otherwise | It is between the pivots. Nothing to do: `mm` moves on and the "between" zone grows by one. |

#### Traced run: `dualPivot([34, 12, 22, 9, 4, 60, 56, 14])`

The range has 8 elements (`left = 0`, `right = 7`). `right - left = 7` is not less than `CUTOFF`, so the split runs.

**Pivots.** `arr[0] = 34 > arr[7] = 14`, so they are swapped. `pivotLeft = 14`, `pivotRight = 34`, `ll = 1`, `rr = 6`.

```
[14, 12, 22,  9,  4, 60, 56, 34]
```

| mm | `arr[mm]` | what happens | ll | rr | array after |
|---|---|---|---|---|---|
| 1 | 12 | 12 < 14: swap `arr[1]` with `arr[1]` (itself, since `ll == mm`), `ll++` | 2 | 6 | `[14, 12, 22, 9, 4, 60, 56, 34]` |
| 2 | 22 | between 14 and 34: stays | 2 | 6 | unchanged |
| 3 | 9 | 9 < 14: swap `arr[3]` with `arr[2]`, `ll++` | 3 | 6 | `[14, 12, 9, 22, 4, 60, 56, 34]` |
| 4 | 4 | 4 < 14: swap `arr[4]` with `arr[3]`, `ll++` | 4 | 6 | `[14, 12, 9, 4, 22, 60, 56, 34]` |
| 5 | 60 | 60 > 34: `arr[6] = 56` is also bigger, so `rr` skips it and stops at 5 (`mm < rr` is false). Swap `arr[5]` with itself, `rr--` | 4 | 4 | unchanged |

Now `mm = 6` is greater than `rr = 4`, so the loop ends:

```
[14 | 12  9  4 | 22 | 60  56 | 34]
 PL   < 14      between   > 34   PR
```

**Why the swap at `mm = 1` changes nothing.** The swap is `arr[mm] ↔ arr[ll]`, and both are 1 at that point. The pivot 14 is at index 0, which neither `mm` nor `ll` points at: the zones start after it, at `left + 1`. The effect of that step is only `ll++`, which includes the 12 in the left zone. The first swap that really moves something is at `mm = 3`.

**Put the pivots in place.** `ll--` gives 3, `rr++` gives 5.

- Swap `arr[0]` and `arr[3]`: the 14 goes after the left zone, and the 4 goes to the front.
- Swap `arr[7]` and `arr[5]`: the 34 goes before the right zone, and the 60 goes to the end.

```
[ 4, 12,  9, 14, 22, 34, 56, 60]
  └─ left ─┘ ↑   ↑   ↑  └─ right ┘
     zone   14  22  34     zone
```

Both pivots (14 at index 3, 34 at index 5) are now in their final positions, and so is the 22 in the middle zone.

**Three recursive calls:**

| Call | Range | Contents | Result |
|---|---|---|---|
| `dualPivot(0, 2)` | left zone | `[4, 12, 9]` | 3 elements, `insertionSort` gives `[4, 9, 12]` |
| `dualPivot(4, 4)` | middle zone | `[22]` | 1 element, `left < right` is false, nothing happens |
| `dualPivot(6, 7)` | right zone | `[56, 60]` | 2 elements, `insertionSort` leaves `[56, 60]` |

Result: `[4, 9, 12, 14, 22, 34, 56, 60]`.

This is the same split as the book's Figure 6-9: `12 9 4` / 14 / `22` / 34 / `60 56`. Inside each zone the order differs only because of how the swaps happened.

#### What is guaranteed when the loop and the last two swaps finish

- Every element **before** `pivotLeft` is **strictly smaller** than it, because the code only sends a value left when `pivotLeft > arr[mm]`. A value equal to `pivotLeft` stays in the middle zone.
- Every element **after** `pivotRight` is **strictly bigger** than it, because the code only sends a value right when `arr[mm] > pivotRight`. A value equal to `pivotRight` also stays in the middle zone.
- Every element **between** the pivots is from `pivotLeft` up to `pivotRight`, equal values included.
- Both pivots are in their final sorted positions.
- The order **inside** each zone is not guaranteed. That is the job of the next three recursive calls, not of the current call.

I checked this on 20,000 random arrays of 8 to 17 elements with many duplicates (values 0 to 7), and there were 0 violations.

#### Details worth noticing

- **The extra check after the `rr` swap.** When a big value is swapped to the right, whatever arrives at `mm` has never been looked at. It could be smaller than `pivotLeft`, so the code tests it right away. In the trace above the incoming value was the 60 itself, so nothing happened.
- **The `mm < rr` test in the `while` loop** stops `rr` from moving left of `mm`. In the trace, that is why `rr` stopped at 5 and did not skip the 60 too.

#### Compared with single-pivot quick sort

| | Quick sort (single-pivot) | Dual-pivot |
|---|---|---|
| Pivots per partition | 1 | 2 |
| Parts after partitioning | 2 | 3 |
| Recursive calls | 2 | 3 |
| Pivots in their final position | 1 | 2 |
| Boundaries tracked in the loop | `p` | `ll` and `rr` |

If single-pivot is clear, the rest is one more boundary. The recursion shape, the idea of keeping invariants about which zone each position belongs to, the pivots staying out of the way until the end, and the hybrid cutoff all carry over unchanged. The new parts are the second boundary `rr` scanning from the right, the re-check of the value that arrives at `mm` after a right swap, and the first swap that orders the two pivots.

#### Cost

- **Typical:** O(n log n), with a shallower recursion than single-pivot, because each partition makes 3 parts.
- **Worst case:** still O(n²). With the first and last elements as pivots, an already sorted array puts the two extremes in the pivot positions, so the left and right zones are empty and the middle zone holds the other n − 2 elements. The book notes that for nearly sorted data, choosing two middle elements as pivots is better.
- **Memory:** in place, with a recursion stack. **Not stable.**
- **Duplicates:** equal values go to the middle zone, and an array of all equal values lands entirely in it. It still sorts correctly, but each call shrinks the range by only 2.
- **Hybrid:** with `CUTOFF = 7`, small ranges at the bottom of the recursion use insertion sort.

### Merge sort

Divide and conquer, like quick sort, but the work happens on the way **back up**: split the array in half, sort each half recursively, then **merge** the two sorted halves into one sorted array. A merge of two sorted sequences is easy and takes one pass, because the smallest remaining value is always one of the two front values. A range of 0 or 1 elements is already sorted, which is the base case.

Code (`merge-sort.js`):

```js
const mergeSort = (arr, left = 0, right = arr.length - 1) => {
    if (right > left) {
        const split = Math.floor((left + right) / 2);

        const arrL = mergeSort(arr.slice(left, split + 1));
        const arrR = mergeSort(arr.slice(split + 1, right + 1));

        let ll = 0;
        let rr = 0;
        for (let i = left; i <= right; i++) {
            if (ll !== arrL.length && (rr === arrR.length || arrL[ll] <= arrR[rr])) {
                arr[i] = arrL[ll];
                ll++;
            } else {
                arr[i] = arrR[rr];
                rr++;
            }
        }
    }

    return arr;
};
```

#### The idea

| Part | What it does |
|---|---|
| `right > left` | Base case. A range of 0 or 1 elements is already sorted. |
| `split` | The index of the last element of the left half. |
| `arrL`, `arrR` | The two halves, each sorted by a recursive call. `slice` makes copies, so they are separate arrays. |
| `ll`, `rr` | Pointers to the front of `arrL` and `arrR`. Each only moves forward. |
| `i` | The position in `arr` to write next, from `left` to `right`. |
| `ll !== arrL.length && (…)` | The left half still has elements, and either the right half is exhausted or its front value is not smaller. Then take from the left. |
| `arrL[ll] <= arrR[rr]` | `<=` takes equal values from the left half first, which keeps the sort stable. |
| `else` | Take from the right half. This also covers the left half being exhausted: the rest of the right half is copied in order, with no comparison. |

#### Which array is `arr`?

- In the **top-level call**, `arr` is the array you passed in, the same object, not a copy. The merge writes into it, so your original array ends up sorted. That is why `mergeSort(data)` changes `data` and also returns it.
- In the **recursive calls**, `arr` is a **copy** made by `slice` in the parent call. Each child sorts its own copy in place and returns it, and the parent receives it as `arrL` or `arrR`.
- In recursive calls `left` has its default value 0, so `i` runs from 0 to the copy's last index. With an explicit range, like `mergeSort([9, 8, 7, 6, 5, 4], 1, 4)`, `i` runs from 1 to 4 and only that part of the original is written, which gives `[9, 5, 6, 7, 8, 4]`.
- The copying matters. If `arrL` and `arrR` were views of `arr`, writing `arr[i]` would overwrite values the merge still has to read. With copies, `arr` can be overwritten freely. It is also why merge sort needs O(n) extra memory.

#### The whole run: `mergeSort([34, 12, 22, 9, 4, 60, 56, 14])`

```
[34, 12, 22,  9,  4, 60, 56, 14]
    split ↓
[34 12 22 9]            [4 60 56 14]
[34 12] [22 9]          [4 60] [56 14]
[34][12] [22][9]        [4][60] [56][14]         single elements, already sorted
    merge ↑
[12 34] [9 22]          [4 60] [14 56]           4 merges of 1 + 1
[9 12 22 34]            [4 14 56 60]             2 merges of 2 + 2
[4 9 12 14 22 34 56 60]                          1 merge of 4 + 4
```

That is 7 merges (4 + 2 + 1). The two lower levels are traced in detail below.

#### Traced merges: four 2-element arrays into two 4-element arrays

By now the recursion has produced four sorted 2-element arrays: `[12, 34]`, `[9, 22]`, `[4, 60]` and `[14, 56]`. They are merged in pairs. `_` means "not written yet".

**Merge 1:** `[12, 34]` + `[9, 22]`

| i | compare | take | ll | rr | result so far |
|---|---|---|---|---|---|
| 0 | `arrL[0]=12` vs `arrR[0]=9`: 12 > 9 | right: **9** | 0 | 1 | `[9, _, _, _]` |
| 1 | `arrL[0]=12` vs `arrR[1]=22`: 12 <= 22 | left: **12** | 1 | 1 | `[9, 12, _, _]` |
| 2 | `arrL[1]=34` vs `arrR[1]=22`: 34 > 22 | right: **22** | 1 | 2 | `[9, 12, 22, _]` |
| 3 | right half is exhausted | left: **34** | 2 | 2 | `[9, 12, 22, 34]` |

**Merge 2:** `[4, 60]` + `[14, 56]`

| i | compare | take | ll | rr | result so far |
|---|---|---|---|---|---|
| 0 | `arrL[0]=4` vs `arrR[0]=14`: 4 <= 14 | left: **4** | 1 | 0 | `[4, _, _, _]` |
| 1 | `arrL[1]=60` vs `arrR[0]=14`: 60 > 14 | right: **14** | 1 | 1 | `[4, 14, _, _]` |
| 2 | `arrL[1]=60` vs `arrR[1]=56`: 60 > 56 | right: **56** | 1 | 2 | `[4, 14, 56, _]` |
| 3 | right half is exhausted | left: **60** | 2 | 2 | `[4, 14, 56, 60]` |

- The pattern of left and right picks depends only on the data: merge 1 alternates, while merge 2 takes the 4 from the left and then the 14 and 56 together from the right.
- Both merges end with the "exhausted" case: the leftover element of the left half (34, or 60) is copied with no comparison.

#### Traced merge: two 4-element arrays into one 8-element array

The inputs are the two results above: `arrL = [9, 12, 22, 34]` and `arrR = [4, 14, 56, 60]`. In the top-level call, `arr` is the original array, and the merge overwrites it from index 0 to 7. That is safe, because `arrL` and `arrR` are separate copies.

| i | compare | take | ll | rr | `arr` so far |
|---|---|---|---|---|---|
| 0 | `arrL[0]=9` vs `arrR[0]=4`: 9 > 4 | right: **4** | 0 | 1 | `[4, _, _, _, _, _, _, _]` |
| 1 | `arrL[0]=9` vs `arrR[1]=14`: 9 <= 14 | left: **9** | 1 | 1 | `[4, 9, _, _, _, _, _, _]` |
| 2 | `arrL[1]=12` vs `arrR[1]=14`: 12 <= 14 | left: **12** | 2 | 1 | `[4, 9, 12, _, _, _, _, _]` |
| 3 | `arrL[2]=22` vs `arrR[1]=14`: 22 > 14 | right: **14** | 2 | 2 | `[4, 9, 12, 14, _, _, _, _]` |
| 4 | `arrL[2]=22` vs `arrR[2]=56`: 22 <= 56 | left: **22** | 3 | 2 | `[4, 9, 12, 14, 22, _, _, _]` |
| 5 | `arrL[3]=34` vs `arrR[2]=56`: 34 <= 56 | left: **34** | 4 | 2 | `[4, 9, 12, 14, 22, 34, _, _]` |
| 6 | left half is exhausted (`ll === arrL.length`) | right: **56** | 4 | 3 | `[4, 9, 12, 14, 22, 34, 56, _]` |
| 7 | left half is exhausted | right: **60** | 4 | 4 | `[4, 9, 12, 14, 22, 34, 56, 60]` |

- For `i = 0` to `5` both halves still have elements, so the comparison `arrL[ll] <= arrR[rr]` decides. For `i = 6` and `7` the left half is exhausted, so the first condition is false and the code goes straight to the `else`, with no comparison. The leftover `56` and `60` are copied in order, which is correct because the right half is already sorted.
- Only 6 comparisons for 8 elements. A merge costs at most n − 1 comparisons, so merging n elements is O(n).
- Each pointer only moves forward (`ll` and `rr` both went 0 to 4), and together they made exactly 8 steps, one per output position. Nothing is compared twice.

#### Cost

Comparisons in this run: 4 (the 1 + 1 merges, one each) + 6 + 6 (the two levels traced above) = 16.

- **Time:** O(n log n) in every case. The array is halved about log n times, and each level of merges reads every element about once, so about n comparisons per level. Sorted, reversed and random input cost about the same, so there is no bad pivot to worry about, unlike quick sort.
- **Memory:** O(n) extra, because every call makes copies with `slice`. Quick sort and the other sorts above work in place.
- **Stability:** stable. The `<=` takes equal values from the left half first, so equal values keep their original order.
- **Earlier version of the code:** the merge condition once read `!arr[ll] > arrL[rr]` and copied `arr[ll]`, which compared the wrong arrays and returned `[14, 14, 14, …]`. The right form uses `arrL[ll] <= arrR[rr]` and copies from `arrL[ll]`.

### Bitmap sort

A sort that never compares two elements with each other. It **marks** each value on a number line (the bitmap), then reads the marks back in order. It is like ticking numbers off on a ruler and reading the ticks from left to right: the ruler is already in order, so reading it gives a sorted list.

The catch: it only works for **distinct integers**. A slot is either marked or not, so it cannot count a value twice.

Code (`bitmap-sort.js`):

```js
const bitmapSort = (arr, from = 0, to = arr.length - 1) => {
    const copy = arr.slice(from, to + 1);
    const minKey = Math.min(...copy);
    const maxKey = Math.max(...copy);

    const bitmap = new Array(maxKey - minKey + 1).fill(false);
    copy.forEach((v) => {
        if (bitmap[v - minKey]) {
            throw new Error("Cannot sort... duplicate values");
        } else {
            bitmap[v - minKey] = true;
        }
    });

    let k = from;
    bitmap.forEach((v, i) => {
        if (v) {
            arr[k] = i + minKey;
            k++;
        }
    });

    return arr;
};
```

#### The idea

| Part | What it does |
|---|---|
| `copy` | The range to sort, copied, so the values being marked are not affected when `arr` is overwritten later. |
| `minKey`, `maxKey` | The smallest and biggest values. They decide how long the ruler must be. |
| `bitmap` | One slot for every possible value from `minKey` to `maxKey`, all `false` ("absent") at the start. Its length is `maxKey - minKey + 1`. |
| `v - minKey` | The slot of value `v`. Subtracting `minKey` puts the smallest value in slot 0, so negative numbers and large offsets both work. |
| `if (bitmap[v - minKey])` | The slot is already marked, so the value was seen before: a duplicate, and the code throws. |
| `bitmap.forEach((v, i) => …)` | Walks the slots from 0 up, so the values come out in increasing order. |
| `i + minKey` | Undoes the subtraction and gives the original value of a marked slot. |
| `k` | The next position to write in `arr`, starting at `from`. |

#### Traced run: `bitmapSort([34, 12, 22, 9, 4, 60, 56, 14])`

**Step 1: find the range.** `minKey = 4` and `maxKey = 60`, so the bitmap has `60 − 4 + 1 = 57` slots (indexes 0 to 56).

**Step 2: mark each value.** Each value goes to slot `v − 4`:

| value `v` | slot `v − 4` |
|---|---|
| 34 | 30 |
| 12 | 8 |
| 22 | 18 |
| 9 | 5 |
| 4 | 0 |
| 60 | 56 |
| 56 | 52 |
| 14 | 10 |

The bitmap now has `true` at slots 0, 5, 8, 10, 18, 30, 52 and 56, and `false` in the other 49 slots:

```
slot:  0 1 2 3 4 5 6 7 8 9 10 ... 18 ... 30 ... 52 ... 56
      [T . . . . T . . T . T  ... T  ... T  ... T  ... T]
```

**Step 3: read the marks back in order.** Scan the slots from 0 upward. Each `true` slot writes `i + 4` to `arr[k]`:

| slot `i` | `i + minKey` | written to | `arr` so far |
|---|---|---|---|
| 0 | 4 | `arr[0]` | `[4, …]` |
| 5 | 9 | `arr[1]` | `[4, 9, …]` |
| 8 | 12 | `arr[2]` | `[4, 9, 12, …]` |
| 10 | 14 | `arr[3]` | `[4, 9, 12, 14, …]` |
| 18 | 22 | `arr[4]` | `[4, 9, 12, 14, 22, …]` |
| 30 | 34 | `arr[5]` | `[4, 9, 12, 14, 22, 34, …]` |
| 52 | 56 | `arr[6]` | `[4, 9, 12, 14, 22, 34, 56, …]` |
| 56 | 60 | `arr[7]` | `[4, 9, 12, 14, 22, 34, 56, 60]` |

The other 49 slots are `false` and write nothing. Result: `[4, 9, 12, 14, 22, 34, 56, 60]`.

- **No comparison between elements.** The only comparisons are the `if (bitmap[...])` checks. The order comes from the position on the ruler, not from asking "is a bigger than b".
- **The original order is irrelevant.** Sorted, reversed and random input produce the same bitmap, so the cost is the same.

#### Cases that throw

| Input | Error | Why |
|---|---|---|
| `[3, 1, 3, 2]` | `Error: Cannot sort... duplicate values` | The slot of the second 3 is already `true`. |
| `[]` | `RangeError: Invalid array length` | `Math.min()` of nothing is `Infinity` and `Math.max()` is `-Infinity`, so the bitmap size is invalid. Unlike the other sorts, it does not return `[]`. |

A very large array can also fail in `Math.min(...copy)`, because the spread passes every element as a function argument.

#### Cost

| | Cost |
|---|---|
| Time | O(n + R), where n is the number of elements and R = `maxKey − minKey + 1` is the range of the values |
| Memory | O(R) for the bitmap, plus O(n) for `copy` |

- **Fast when the range is small.** If R is about the same as n (for example, a permutation of 1 to n), it is O(n), faster than the O(n log n) of comparison sorts.
- **Bad when the range is huge.** `[1, 1000000]` has two values but needs a bitmap of a million slots, and the scan visits all of them. The cost depends on how spread out the values are, not only on how many there are.
- **Not in place:** it needs the bitmap and `copy`. Stability does not apply, since all values are distinct.
- **Where it fits:** a large set of distinct IDs in a known, small range (for example, which seat numbers in a theater are taken). In a real implementation each slot is one bit, which is where the name comes from. Here each slot is a whole JavaScript boolean, which is simpler but much bigger.

### Counting sort

Bitmap sort puts a tick on each value, so it cannot handle duplicates. Counting sort keeps a **count** for every possible value instead of a tick, then uses the counts to work out exactly where each value belongs in the output. Like bitmap sort, it never compares two elements with each other.

Code (`counting-sort.js`):

```js
const countingSort = (arr, from = 0, to = arr.length - 1) => {
    const copy = arr.slice(from, to + 1);
    const minKey = Math.min(...copy);
    const maxKey = Math.max(...copy);

    const count = new Array(maxKey - minKey + 1).fill(0);
    copy.forEach((v) => count[v - minKey]++);

    const place = new Array(maxKey - minKey + 1).fill(0);
    place.forEach((v, i) => {
        place[i] = i === 0 ? from : place[i - 1] + count[i - 1];
    });

    copy.forEach((v) => {
        arr[place[v - minKey]] = v;
        place[v - minKey]++;
    });

    return arr;
};
```

#### The idea

| Part | What it does |
|---|---|
| `copy` | The range to sort, copied. Step 4 overwrites `arr` while it reads the values, so it must read from a copy. |
| `minKey`, `maxKey` | The smallest and biggest values. Slot `i` stands for the value `i + minKey`. |
| `count[v - minKey]++` | `count[i]` is how many times the value of slot `i` appears. The offset puts the smallest value in slot 0, as in bitmap sort. |
| `place[i]` | The index in `arr` where the **first** copy of the value of slot `i` must be written. |
| `place[0] = from` | The smallest value starts at the beginning of the range. |
| `place[i - 1] + count[i - 1]` | Every other value starts right after the block of the previous value. It is a running total (a prefix sum) of the counts. |
| `arr[place[v - minKey]] = v` | Write the value at the next free position of its block. |
| `place[v - minKey]++` | Move that position one step right, so the next copy of the same value goes right after it. |

#### Traced run: `countingSort([51, 51, 47, 50, 53, 48, 47, 53, 51, 50])`

The data has 10 values, so `from = 0` and `to = 9`.

**Step 1: copy and range.**

```
arr  = [51, 51, 47, 50, 53, 48, 47, 53, 51, 50]
copy = [51, 51, 47, 50, 53, 48, 47, 53, 51, 50]     (a separate copy of arr)
```

`minKey = 47`, `maxKey = 53`, so there are `53 − 47 + 1 = 7` slots. Slot `i` stands for the value `i + 47`:

| slot | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| value | 47 | 48 | 49 | 50 | 51 | 52 | 53 |

**Step 2: count.** For each value in `copy`, add 1 to `count[v − 47]`:

| v | slot `v − 47` | `count` after |
|---|---|---|
| 51 | 4 | `[0, 0, 0, 0, 1, 0, 0]` |
| 51 | 4 | `[0, 0, 0, 0, 2, 0, 0]` |
| 47 | 0 | `[1, 0, 0, 0, 2, 0, 0]` |
| 50 | 3 | `[1, 0, 0, 1, 2, 0, 0]` |
| 53 | 6 | `[1, 0, 0, 1, 2, 0, 1]` |
| 48 | 1 | `[1, 1, 0, 1, 2, 0, 1]` |
| 47 | 0 | `[2, 1, 0, 1, 2, 0, 1]` |
| 53 | 6 | `[2, 1, 0, 1, 2, 0, 2]` |
| 51 | 4 | `[2, 1, 0, 1, 3, 0, 2]` |
| 50 | 3 | `[2, 1, 0, 2, 3, 0, 2]` |

Final `count = [2, 1, 0, 2, 3, 0, 2]`. The counts add up to 10, one per element:

| value | 47 | 48 | 49 | 50 | 51 | 52 | 53 |
|---|---|---|---|---|---|---|---|
| count | 2 | 1 | 0 | 2 | 3 | 0 | 2 |

**Step 3: starting positions (`place`).** `place[0] = from`, and every other slot is `place[i − 1] + count[i − 1]`:

| slot | value | formula | `place[i]` | `place` so far |
|---|---|---|---|---|
| 0 | 47 | `from` | 0 | `[0, 0, 0, 0, 0, 0, 0]` |
| 1 | 48 | `0 + count[0] = 0 + 2` | 2 | `[0, 2, 0, 0, 0, 0, 0]` |
| 2 | 49 | `2 + count[1] = 2 + 1` | 3 | `[0, 2, 3, 0, 0, 0, 0]` |
| 3 | 50 | `3 + count[2] = 3 + 0` | 3 | `[0, 2, 3, 3, 0, 0, 0]` |
| 4 | 51 | `3 + count[3] = 3 + 2` | 5 | `[0, 2, 3, 3, 5, 0, 0]` |
| 5 | 52 | `5 + count[4] = 5 + 3` | 8 | `[0, 2, 3, 3, 5, 8, 0]` |
| 6 | 53 | `8 + count[5] = 8 + 0` | 8 | `[0, 2, 3, 3, 5, 8, 8]` |

Where each block will land in the final array:

| value | 47 | 48 | 49 | 50 | 51 | 52 | 53 |
|---|---|---|---|---|---|---|---|
| starts at index | 0 | 2 | 3 | 3 | 5 | 8 | 8 |
| how many | 2 | 1 | 0 | 2 | 3 | 0 | 2 |
| indexes used | 0–1 | 2 | none | 3–4 | 5–7 | none | 8–9 |

Values with a count of 0 (49 and 52) take no space, so the next value starts at the same index.

**Step 4: write each value from `copy` into `arr`.** `copy` stays unchanged, and the loop reads it left to right:

| # | v | slot | writes | `arr` after | `place` after |
|---|---|---|---|---|---|
| 1 | 51 | 4 | `arr[5] = 51` | `[51, 51, 47, 50, 53, 51, 47, 53, 51, 50]` | `[0, 2, 3, 3, 6, 8, 8]` |
| 2 | 51 | 4 | `arr[6] = 51` | `[51, 51, 47, 50, 53, 51, 51, 53, 51, 50]` | `[0, 2, 3, 3, 7, 8, 8]` |
| 3 | 47 | 0 | `arr[0] = 47` | `[47, 51, 47, 50, 53, 51, 51, 53, 51, 50]` | `[1, 2, 3, 3, 7, 8, 8]` |
| 4 | 50 | 3 | `arr[3] = 50` | `[47, 51, 47, 50, 53, 51, 51, 53, 51, 50]` | `[1, 2, 3, 4, 7, 8, 8]` |
| 5 | 53 | 6 | `arr[8] = 53` | `[47, 51, 47, 50, 53, 51, 51, 53, 53, 50]` | `[1, 2, 3, 4, 7, 8, 9]` |
| 6 | 48 | 1 | `arr[2] = 48` | `[47, 51, 48, 50, 53, 51, 51, 53, 53, 50]` | `[1, 3, 3, 4, 7, 8, 9]` |
| 7 | 47 | 0 | `arr[1] = 47` | `[47, 47, 48, 50, 53, 51, 51, 53, 53, 50]` | `[2, 3, 3, 4, 7, 8, 9]` |
| 8 | 53 | 6 | `arr[9] = 53` | `[47, 47, 48, 50, 53, 51, 51, 53, 53, 53]` | `[2, 3, 3, 4, 7, 8, 10]` |
| 9 | 51 | 4 | `arr[7] = 51` | `[47, 47, 48, 50, 53, 51, 51, 51, 53, 53]` | `[2, 3, 3, 4, 8, 8, 10]` |
| 10 | 50 | 3 | `arr[4] = 50` | `[47, 47, 48, 50, 50, 51, 51, 51, 53, 53]` | `[2, 3, 3, 5, 8, 8, 10]` |

**Final state:**

```
arr   = [47, 47, 48, 50, 50, 51, 51, 51, 53, 53]     sorted
copy  = [51, 51, 47, 50, 53, 48, 47, 53, 51, 50]     unchanged
count = [2, 1, 0, 2, 3, 0, 2]                         unchanged
place = [2, 3, 3, 5, 8, 8, 10]
```

#### What to notice

- **`arr` is half-written in the middle.** After write #3 it is `[47, 51, 47, 50, 53, 51, …]`, with old values still in slots not yet written. That is fine: each of the 10 positions is written exactly once, and the old values are never read, because the reads come from `copy`. This is why `copy` exists.
- **`place` ends at the start of the next block.** Each `place[i]` finishes at its starting value plus `count[i]` (for example `place[4]` went 5 → 8, and `place[0]` went 0 → 2).
- **Equal values are written in input order.** The three 51s go to indexes 5, 6 and 7 in the order they appear in `copy` (positions 0, 1 and 8). That is why the sort is **stable**. For plain numbers it can't be seen, but it matters if you adapt the sort to records with a numeric key.
- **The values are never compared.** The position of a value comes from the number of smaller values, which `place` adds up.
- **Two slots (49 and 52) are never used** because their counts are 0. The 7 slots are still scanned, so the cost is O(n + R) with R = 7.
- **Bitmap sort is the case where every count is at most 1.** Counting sort handles that case too, and also duplicates.

#### Cost

| | Cost |
|---|---|
| Time | O(n + R), where n is the number of elements and R = `maxKey − minKey + 1` is the range of the values |
| Memory | O(R) for `count` and `place`, plus O(n) for `copy` |

- **Fast when the range is small compared with n.** Sorting a million ages between 0 and 120 takes about a million steps, much less than the n log n (about 20 million) of a comparison sort. It goes below the O(n log n) limit that applies to sorts based on comparisons, by using the values themselves as positions.
- **Bad when the range is huge.** `[1, 1000000]` needs two arrays of a million slots for two values, as with bitmap sort.
- **Limits:** it needs integers, because the values are used as array indexes. `[]` throws a `RangeError` (`Math.min()` and `Math.max()` of nothing are infinite). `Math.min(...copy)` can fail on very large arrays, because the spread passes every element as an argument.
- **Not in place** (it needs `count`, `place` and `copy`), but **stable**.
