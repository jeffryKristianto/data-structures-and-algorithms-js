# Chapter 1: Using JavaScript

Starts on book page 3.

| Section | Page |
|---|---|
| Modern JavaScript Features | 4 |
| JavaScript Development Tools | 13 |

## Why learn data structures and algorithms?

A **data structure** is a way of organizing data in memory so that certain operations are fast and easy. An **algorithm** is the step-by-step procedure that works on that data. The structure decides which algorithms are possible and how fast they run.

No structure is best at everything. Each one trades something for something else:

| Structure | Good at | Bad at |
|---|---|---|
| Array | reading `arr[i]` (O(1)) | inserting in the middle (shifts the later elements, O(n)) |
| Linked list | inserting or removing at a known spot (O(1)) | reaching the i-th element (O(n)) |
| Stack / queue | last-in-first-out / first-in-first-out order | anything outside that one access pattern |
| Hash table (`Map`) | lookup by key (about O(1)) | keeping items sorted |
| Tree / heap | ordered data, "give me the smallest" | plain indexing |

### Why, when libraries already exist?

Use the built-in `sort`, `Map` and `Set` in real code. They are tested and tuned. The point of learning the internals is different:

- **Choosing the right tool.** Calling `list.includes(x)` inside a loop is O(n²). Putting the values in a `Set` first makes it O(n). Using `shift()` on a big array as a queue is O(n) per call.
- **Predicting performance.** O(n²) against O(n log n) is the difference between a blink and a minute at a million elements. A quick sort with a bad pivot made 499,500 comparisons on 1,000 sorted elements, against about 8,000 to 11,000 with a good pivot.
- **Knowing where a library surprises you.** The default `sort()` compares values as strings, so `[10, 9, 1].sort()` gives `[1, 10, 9]`. Stability, in-place versus copy and comparison functions all matter.
- **Problems with no ready-made call.** Many real tasks are an algorithm in disguise (shortest route, scheduling, deduplicating, top-k, caching). Recursion, backtracking and memoization are patterns you reuse.
- **Designing and debugging.** Someone has to write the libraries, and your own queues, trees and graphs are common. Knowing how a structure behaves helps with slow code and edge cases like empty input, duplicates and a single element.
- **Thinking skills.** Tracing, finding invariants, base cases and counting cost carry over to all programming.

You do not need to memorize every algorithm. You need to know what exists, what each costs and when it fits, and to work out the details when needed. Implementing and tracing them, as in these chapters, is how that intuition grows.
