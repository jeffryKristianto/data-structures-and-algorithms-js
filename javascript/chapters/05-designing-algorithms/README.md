# Chapter 5: Designing Algorithms

Starts on book page 63.

| Section | Page |
|---|---|
| Recursion | 64 |
| Dynamic Programming | 72 |
| Brute-Force Search | 82 |
| Greedy Algorithms | 87 |

## Recursion

### Tower of Hanoi: full call traces

Code (`hanoi.js`):

```js
const towers = (disks, origin, extra, destination) => {
    if (disks > 0) {
        towers(disks - 1, origin, destination, extra);
        console.log(`Move disk ${disks} from ${origin} to ${destination}`);
        towers(disks - 1, extra, origin, destination);
    }
}
```

Arguments are `(disks, origin, extra, destination)`. Every `towers(0, ...)` call is the base case: it fails the `disks > 0` check and returns without doing anything.

#### `towers(3, A, B, C)`

7 moves, 15 calls (7 that print a move, 8 `towers(0)` calls).

```
towers(3, A, B, C)
├─ towers(2, A, C, B)
│  ├─ towers(1, A, B, C)
│  │  ├─ towers(0, A, C, B)   // nothing
│  │  ├─ Move disk 1 from A to C
│  │  └─ towers(0, B, A, C)   // nothing
│  ├─ Move disk 2 from A to B
│  └─ towers(1, C, A, B)
│     ├─ towers(0, C, B, A)   // nothing
│     ├─ Move disk 1 from C to B
│     └─ towers(0, A, C, B)   // nothing
├─ Move disk 3 from A to C
└─ towers(2, B, A, C)
   ├─ towers(1, B, C, A)
   │  ├─ towers(0, B, A, C)   // nothing
   │  ├─ Move disk 1 from B to A
   │  └─ towers(0, C, B, A)   // nothing
   ├─ Move disk 2 from B to C
   └─ towers(1, A, B, C)
      ├─ towers(0, A, C, B)   // nothing
      ├─ Move disk 1 from A to C
      └─ towers(0, B, A, C)   // nothing
```

#### `towers(4, A, B, C)`

15 moves, 31 calls (15 that print a move, 16 `towers(0)` calls).

```
towers(4, A, B, C)
├─ towers(3, A, C, B)
│  ├─ towers(2, A, B, C)
│  │  ├─ towers(1, A, C, B)
│  │  │  ├─ towers(0, A, B, C)   // nothing
│  │  │  ├─ Move disk 1 from A to B
│  │  │  └─ towers(0, C, A, B)   // nothing
│  │  ├─ Move disk 2 from A to C
│  │  └─ towers(1, B, A, C)
│  │     ├─ towers(0, B, C, A)   // nothing
│  │     ├─ Move disk 1 from B to C
│  │     └─ towers(0, A, B, C)   // nothing
│  ├─ Move disk 3 from A to B
│  └─ towers(2, C, A, B)
│     ├─ towers(1, C, B, A)
│     │  ├─ towers(0, C, A, B)   // nothing
│     │  ├─ Move disk 1 from C to A
│     │  └─ towers(0, B, C, A)   // nothing
│     ├─ Move disk 2 from C to B
│     └─ towers(1, A, C, B)
│        ├─ towers(0, A, B, C)   // nothing
│        ├─ Move disk 1 from A to B
│        └─ towers(0, C, A, B)   // nothing
├─ Move disk 4 from A to C
└─ towers(3, B, A, C)
   ├─ towers(2, B, C, A)
   │  ├─ towers(1, B, A, C)
   │  │  ├─ towers(0, B, C, A)   // nothing
   │  │  ├─ Move disk 1 from B to C
   │  │  └─ towers(0, A, B, C)   // nothing
   │  ├─ Move disk 2 from B to A
   │  └─ towers(1, C, B, A)
   │     ├─ towers(0, C, A, B)   // nothing
   │     ├─ Move disk 1 from C to A
   │     └─ towers(0, B, C, A)   // nothing
   ├─ Move disk 3 from B to C
   └─ towers(2, A, B, C)
      ├─ towers(1, A, C, B)
      │  ├─ towers(0, A, B, C)   // nothing
      │  ├─ Move disk 1 from A to B
      │  └─ towers(0, C, A, B)   // nothing
      ├─ Move disk 2 from A to C
      └─ towers(1, B, A, C)
         ├─ towers(0, B, C, A)   // nothing
         ├─ Move disk 1 from B to C
         └─ towers(0, A, B, C)   // nothing
```

Reading the 4-disk trace: the first `towers(3, A, C, B)` parks disks 1-3 on B, disk 4 moves once (A to C), then `towers(3, B, A, C)` moves them onto C. Inside `towers(3, A, C, B)` the target is B, so the roles of `extra` and `destination` are swapped compared to the top-level call.

### Squarest Game on the Beach (backtracking)

Book page 70. Given dolls with numbers, choose some of them so their numbers add up to exactly 50. This is a subset-sum search done with backtracking.

Code (`squarest.js`):

```js
const solve = (goal, standing, score = 0, dropped = []) => {
    if (score === goal) {
        return dropped;
    } else if (score > goal || standing.length === 0) {
        return null;
    } else {
        const chosen = standing[0];
        const others = standing.slice(1);
        return solve(goal, others, score + chosen, [...dropped, chosen]) || solve(goal, others, score, dropped);
    }
};

console.log(solve(50, [15, 9, 30, 21, 19, 3, 12, 6, 25, 27]));  // [ 19, 6, 25 ]
```

| Parameter | Meaning |
|---|---|
| `goal` | The target total (50). |
| `standing` | The dolls not decided yet. |
| `score` | Sum of the dolls knocked down so far. |
| `dropped` | The numbers knocked down so far (the path being built). |

Each call decides about one doll only, `standing[0]`:

- **Take** (left side of `||`): `solve(goal, others, score + chosen, [...dropped, chosen])`
- **Skip** (right side of `||`): `solve(goal, others, score, dropped)`. It runs only if take returned `null`. This is the backtracking.

Both sides pass `others` (the list without the current doll), so the next doll is decided in both branches.

Base cases:

| Condition | Result |
|---|---|
| `score === goal` | Success: return `dropped`. |
| `score > goal` | Failure (`null`): all numbers are positive, so adding more cannot help. |
| `standing.length === 0` | Failure (`null`): no dolls left and the goal was not reached. |

#### Winning path

The full search makes 630 calls (201 overshoot 50, 112 run out of dolls, 1 succeeds). The full trace is in [`squarest-trace.txt`](squarest-trace.txt). Only the calls on the winning path:

```
solve([15, 9, 30, 21, 19, 3, 12, 6, 25, 27], score 0, dropped [])
   skip 15: solve([9, 30, 21, 19, 3, 12, 6, 25, 27], score 0, dropped [])
      skip 9: solve([30, 21, 19, 3, 12, 6, 25, 27], score 0, dropped [])
         skip 30: solve([21, 19, 3, 12, 6, 25, 27], score 0, dropped [])
            skip 21: solve([19, 3, 12, 6, 25, 27], score 0, dropped [])
               take 19: solve([3, 12, 6, 25, 27], score 19, dropped [19])
                  skip 3: solve([12, 6, 25, 27], score 19, dropped [19])
                     skip 12: solve([6, 25, 27], score 19, dropped [19])
                        take 6: solve([25, 27], score 25, dropped [19, 6])
                           take 25: solve([27], score 50, dropped [19, 6, 25])  → FOUND [19, 6, 25]
```

Doll 27 is never examined: once a call returns a (truthy) array, every `||` above it skips its right side.

#### Notes

- The tree has one level per doll, with two choices each, so the worst case is O(2ⁿ). The `score > goal` check prunes many branches early.
- No `visited` set is needed (unlike `solveMaze`), because each call only looks at the dolls after the current one, so a state is never revisited.
- `skip` must stay on the right side of `||`: if both calls were evaluated eagerly, the search would lose its early stop.

### Tautology checker (brute force)

A **tautology** is a logical formula that is true for every combination of its inputs (for example `x || !x`). `isTautology` checks this by trying every combination of `false` and `true` for the parameters, and stops at the first failure.

Code (`tautology.js`):

```js
const isTautology = (fn, args = []) => {
    if (fn.length === args.length) {
        const result = !!fn(...args);
        if (!result) {
            console.log("Failed at", ...args);
        }

        return result;
    } else {
        return isTautology(fn, [...args, false]) && isTautology(fn, [...args, true]);
    }
}

const f = (x, y) => x || y || (!x && !y);
console.log(isTautology(f)); // true
const g = (x, y) => (x || (!x && y)) === (x || y);
console.log(isTautology(g)); // true
const h = (x, y, z) => !x || (x && z) || !y || (y && z) || z;
console.log(isTautology(h)); // false: Failed at true true false
```

| Part | Meaning |
|---|---|
| `fn.length` | Number of parameters `fn` declares. |
| `args` | The values chosen so far, one per parameter. |
| `fn.length === args.length` | Base case: every parameter has a value, so call `fn` and check the result. |
| `[...args, false]` and `[...args, true]` | Recursive case: choose the next parameter as `false`, then as `true`. |
| `&&` | Both branches must be `true`. If the `false` branch fails, the `true` branch is skipped (short-circuit). |

Results of the three examples:

| Formula | Result | Why |
|---|---|---|
| `f = x \|\| y \|\| (!x && !y)` | `true` | If x or y is true the formula is true; if both are false, `!x && !y` is true. |
| `g = (x \|\| (!x && y)) === (x \|\| y)` | `true` | Both sides are always equal (absorption identity). |
| `h = !x \|\| (x && z) \|\| !y \|\| (y && z) \|\| z` | `false` | Fails at x = true, y = true, z = false. |

#### Recursion tree for `isTautology(f)`

`f = (x, y) => x || y || (!x && !y)`, called with `args = []`. 7 calls: 1 root, 2 middle, 4 leaves. Only the leaves call `f`.

```
isTautology(f, [])                                → true && true = true
├─ isTautology(f, [false])                        → true && true = true
│  ├─ isTautology(f, [false, false])              → f(false, false) = true
│  └─ isTautology(f, [false, true])               → f(false, true)  = true
└─ isTautology(f, [true])                         → true && true = true
   ├─ isTautology(f, [true, false])               → f(true, false)  = true
   └─ isTautology(f, [true, true])                → f(true, true)   = true
```

| Leaf | `x \|\| y \|\| (!x && !y)` | Result |
|---|---|---|
| `[false, false]` | `false \|\| false \|\| (true && true)` | `true` |
| `[false, true]` | `false \|\| true \|\| …` | `true` |
| `[true, false]` | `true \|\| …` | `true` |
| `[true, true]` | `true \|\| …` | `true` |

No `Failed at ...` line is printed, because every leaf returned `true`.

#### Notes

- With n parameters there are 2ⁿ combinations, so the worst case (a real tautology, where every row is checked) is O(2ⁿ) calls. A formula with 20 parameters needs about a million calls.
- It stops at the first failing row: for `h`, the `&&` skips the remaining combinations after printing one counterexample.
- `fn.length` does not count parameters with default values or rest parameters, so this only works with plain `(x, y, z) => ...` functions.
- Like `squarest.js`, it explores a binary decision tree. Here each level is a parameter (`false` or `true`), and there each level was a doll (take or skip).
