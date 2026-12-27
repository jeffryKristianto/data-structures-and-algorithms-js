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

        for (j = i; j > from && arr[j - 1] > temp; j--) {
            arr[j] = arr[j - 1];
        }
        arr[j] = temp;
    }

    return arr;
};
```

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
for (j = i; j > from && arr[j - 1] > temp; j--) {
    arr[j] = arr[j - 1];                              // 1 write per step
}
arr[j] = temp;                                        // put the card down in the gap
```

Like sorting a hand of cards: you don't swap the new card with each neighbour. You hold it in your fingers, slide the bigger cards one place right, and drop it into the gap.

| Part | Why |
|---|---|
| `temp = arr[i]` | When `arr[j]` is overwritten with `arr[j - 1]`, the card that was at `arr[i]` would be lost. `temp` keeps it. |
| `arr[j - 1] > temp` | The comparison uses `temp`, because `arr[j]` no longer holds the card. |
| `let j;` before the loop | `arr[j] = temp` runs after the loop, so `j` must be visible there. When the loop stops, `j` is the index of the gap. |
| `arr[j] = temp` | Overwrites the leftover copy and puts the card in its place. |

#### Traced slide

The `1` at `i = 3` in `[2, 5, 9, 1, 7]`:

```
temp = 1                          [2, 5, 9, 1, 7]   the card is held in temp
j = 3: 9 > 1, shift 9 right       [2, 5, 9, 9, 7]
j = 2: 5 > 1, shift 5 right       [2, 5, 5, 9, 7]
j = 1: 2 > 1, shift 2 right       [2, 2, 5, 9, 7]
j = 0: loop ends (j > from fails)
arr[0] = temp                     [1, 2, 5, 9, 7]   the card is dropped into the gap
```

The array briefly holds duplicates (`9, 9`, then `5, 5`, ...). That is fine: `temp` still has the original value, and the last line overwrites the leftover copy.

#### Full trace of `[5, 2, 9, 1, 7]`

```
start: [5, 2, 9, 1, 7]

i = 1: temp = 2

array: [5, 2, 9, 1, 7]
j = 1: arr[0] = 5 > 2  → shift 5 right       [5, 5, 9, 1, 7]
j = 0: loop ends, because j > from is false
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
j = 0: loop ends, because j > from is false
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
