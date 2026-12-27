# Chapter 4 Exercises

The "Review" notes point to sections in [MathPrimer.md](MathPrimer.md).

The questions are copied from book page 59. The hints are not part of the book. Try each one before reading the answer key.

## 4.1 How Fast Did You Say?

An analyst has just completed a study of a new algorithm and concludes that its running time, depending on its input size $n$, is exactly $17n \log n - 2n^2 + 48$. What do you say about that result?

*Review: sections 1 and 5. Hint: try a large value of $n$. Can a running time have that value?*

**Your answer:**

## 4.2 Weird Bound?

Is it valid to say that $n$ is $O(n^2)$? What about $o(n^2)$? Other orders?

*Review: section 3. Hint: a bound does not have to be tight. Check all five notations.*

**Your answer:**

## 4.3 Of Big Os and Omegas

What can you deduce if a certain function is both $f(n) = O(g(n))$ and $f(n) = \Omega(g(n))$?

*Review: section 3. Hint: write both definitions side by side.*

**Your answer:**

## 4.4 Transitivity?

If $f(n) = O(g(n))$ and $g(n) = O(h(n))$, how are $f(n)$ and $h(n)$ related? What if instead of big O, you were looking at other orders: small o, big theta, and so on?

*Review: sections 3 and 10. Hint: chain the two inequalities. What happens to the constants?*

**Your answer:**

## 4.5 A Bit of Reflection

It seems clear that for any function $f(n)$, you have $f(n) = \Theta(f(n))$. What would you say if working with other orders instead of big theta?

*Review: section 3. Hint: the "loosely like" column. Which of those relations hold between a number and itself?*

**Your answer:**

## 4.6 Going at It Backward

If $f(n) = O(g(n))$, what is the order of $g(n)$ relative to $f(n)$? What if $f(n) = o(g(n))$?

*Review: section 3. Hint: divide the inequality by $c$.*

**Your answer:**

## 4.7 One After the Other

Suppose you have a process that consists of two steps: the first is an $O(n \log n)$ algorithm and the second is an $O(n^2)$ algorithm. What's the order of the whole process? Can you give a general rule?

*Review: section 4.*

**Your answer:**

## 4.8 Loop the Loop

A different but related question: suppose your process consists of an $O(n)$ loop that does an $O(n^2)$ process at each step. What's the order of the whole? Again, can you provide a general rule?

*Review: section 4.*

**Your answer:**

## 4.9 Almost a Power . . .

When analyzing binary search, you learned that if the array's length is $2^k - 1$ for some $k > 0$, the initial array and all subsequent arrays would have an odd length. Can you prove this?

*Review: section 10. Hint: remove the middle element from $2^k - 1$ elements. How long is each half?*

**Your answer:**

## 4.10 It Was the Best of Times; It Was the Worst of Times

What happens if the best-case running time of an algorithm is $\Omega(f(n))$ and the worst case is $O(f(n))$?

*Review: sections 3 and 6. Hint: every input costs something between the best and worst cases.*

**Your answer:**
