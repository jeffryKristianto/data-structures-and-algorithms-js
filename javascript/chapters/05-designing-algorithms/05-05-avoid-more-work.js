/*
 * Question 5.5: Avoid More Work
 *
 * When considering how to arrange blocks in rows (in "Line Breaking with
 * Top-Down DP" on page 74) and when considering splits, you analyzed them
 * as (7, 2, 5) and (3, 6) or (7, 2, 5, 3) and (6). However, this wasn't
 * really needed because blocks 7 + 2 + 5 or 7 + 2 + 5 + 3 couldn't fit
 * in a line. Figure 5-18 shows crossed-out options that an enhanced
 * algorithm wouldn't have considered.
 *
 * Figure 5-18: An even more efficient way to find row breaks
 * (The picture is a tree that starts from 7 2 5 3 6 and splits it into
 * 7 | 2 5 3 6, 7 2 | 5 3 6, 7 2 5 | 3 6 and 7 2 5 3 | 6. The last two
 * splits are crossed out. 7 | 2 5 3 6 is split further into 2 | 5 3 6,
 * 2 5 | 3 6 and 2 5 3 | 6, and 2 | 5 3 6 into 5 | 3 6 and 5 3 | 6.)
 *
 * Can you add this optimization to the code?
 */

// The line-breaking code from the book is in
// resources/data-structures-and-algorithms-book-main/05___designing_algorithms/line_breaks.js
// Copy it here and add the optimization.
