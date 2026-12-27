# Math Primer for Chapter 4: Analyzing Algorithms

The math behind Chapter 4 (book pages 49 to 59) and its exercises.

**Priority:** sections 1 to 6 are needed for the whole book. Sections 7 to 10 are only needed to follow the proofs, which the author says you may skip.

## 1. Functions and growth

An algorithm's cost is written as a function of the input size $n$. For example, $T(n) = 3n + 2$ means an input of size 10 takes $T(10) = 32$ steps.

For large $n$, the fastest-growing term dominates:

$$T(n) = 5n^2 + 100n + 1000$$

| $n$ | $5n^2$ | $100n$ | $1000$ |
|---|---|---|---|
| 10 | 500 | 1,000 | 1,000 |
| 1,000 | 5,000,000 | 100,000 | 1,000 |

## 2. Powers and logarithms

A logarithm is the reverse of a power:

$$\log_2 n = k \iff 2^k = n$$

Read $\log_2 n$ as "how many times can I halve $n$ before reaching 1?" So $\log_2 8 = 3$ and $\log_2 1{,}000{,}000 \approx 20$.

| Rule | Formula |
|---|---|
| Product | $\log(ab) = \log a + \log b$ |
| Quotient | $\log(a/b) = \log a - \log b$ |
| Power | $\log(a^k) = k \log a$ |
| Change of base | $\log_a n = \dfrac{\log_b n}{\log_b a}$ |

The change of base rule shows that logarithm bases differ only by a constant factor, so we write $O(\log n)$ without a base.

## 3. Asymptotic notation

These compare how two functions grow once $n$ is large. Assume $f$ and $g$ are positive.

| Notation | Meaning | Loosely like |
|---|---|---|
| $f = o(g)$ | $f$ grows strictly slower than $g$ | $<$ |
| $f = O(g)$ | $f$ grows no faster than $g$ | $\le$ |
| $f = \Theta(g)$ | $f$ and $g$ grow at the same rate | $=$ |
| $f = \Omega(g)$ | $f$ grows at least as fast as $g$ | $\ge$ |
| $f = \omega(g)$ | $f$ grows strictly faster than $g$ | $>$ |

The precise definition of big O:

$$f(n) = O(g(n)) \iff \exists\, c > 0,\ n_0 : f(n) \le c \cdot g(n) \text{ for all } n \ge n_0$$

Big $\Omega$ is the same with $f(n) \ge c \cdot g(n)$, and $\Theta$ means both hold (with two different constants).

Small $o$ requires the inequality for **every** $c > 0$, which is the same as:

$$f(n) = o(g(n)) \iff \lim_{n \to \infty} \frac{f(n)}{g(n)} = 0$$

**Example:** $3n + 2 = O(n)$, because $3n + 2 \le 4n$ for all $n \ge 2$. Here $c = 4$ and $n_0 = 2$.

## 4. Simplifying orders

| Rule | Example |
|---|---|
| Drop constant factors | $O(9n) = O(n)$ |
| Keep only the dominant term | $O(n^2 + n) = O(n^2)$ |
| Steps one after another: add | $O(f) + O(g) = O(\max(f, g))$ |
| Steps nested in a loop: multiply | $O(f) \cdot O(g) = O(f \cdot g)$ |

## 5. Common orders, slowest-growing first

$$1 \;<\; \log n \;<\; n \;<\; n \log n \;<\; n^2 \;<\; k^n \;<\; n! \qquad (k > 1)$$

where $n! = 1 \times 2 \times \dots \times n$.

| $n$ | $\log_2 n$ | $n \log_2 n$ | $n^2$ | $2^n$ | $n!$ |
|---|---|---|---|---|---|
| 10 | 3.3 | 33 | 100 | 1,024 | 3,628,800 |
| 20 | 4.3 | 86 | 400 | 1,048,576 | $2.4 \times 10^{18}$ |

## 6. Best, worst, average and amortized cost

- **Best and worst case:** the cheapest and most expensive inputs of size $n$.
- **Average case:** the expected cost over all inputs. If each case is equally likely:

$$\text{average} = \frac{1}{n} \sum_{i=1}^{n} \text{cost}_i$$

- **Amortized cost:** the total cost of a long sequence of operations, divided by the number of operations.

Note that best or worst case (which input) is a separate idea from $O$ or $\Omega$ (which kind of bound).

## 7. Sums

$\sum$ means "add up": $\displaystyle\sum_{i=1}^{4} i = 1 + 2 + 3 + 4$.

**Arithmetic series** (average cost of linear search):

$$\sum_{i=1}^{n} i = \frac{n(n+1)}{2} \quad\Rightarrow\quad \text{average} = \frac{n+1}{2} = O(n)$$

**Geometric series** (for $x \ne 1$):

$$\sum_{i=0}^{k} x^i = \frac{x^{k+1} - 1}{x - 1} \quad\Rightarrow\quad 1 + 2 + 4 + \dots + 2^k = 2^{k+1} - 1$$

**Why doubling an array is $O(1)$ amortized:** during $n$ insertions, the array is copied at sizes $1, 2, 4, \dots$, all smaller than $n$. The geometric series shows these copies total less than $2n$. Adding the $n$ simple writes gives less than $3n$ work, or less than 3 per insertion.

**Prefix sums** (the time and space trade-off): store $P_q = \sum_{i=0}^{q} a_i$ once, in $O(n)$ time and memory. Then any range takes $O(1)$:

$$\sum_{i=p}^{q} a_i = P_q - P_{p-1} \qquad (P_{-1} = 0)$$

## 8. A derivative, for the average cost of binary search

You need only two rules:

$$\frac{d}{dx} x^k = k x^{k-1} \qquad\qquad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$$

Let the array have $n = 2^k - 1$ elements. One element is found with 1 comparison, two with 2, four with 3, and so on. The total is:

$$S = \sum_{i=1}^{k} i \cdot 2^{i-1}$$

The trick is to replace 2 with $x$. Define $g(x) = \sum_{i=0}^{k} x^i$, so that $g'(x) = \sum_{i=1}^{k} i x^{i-1}$ and therefore $S = g'(2)$. Differentiating the geometric series formula:

$$g'(x) = \frac{(k+1)x^k (x-1) - (x^{k+1} - 1)}{(x-1)^2}$$

Setting $x = 2$ gives $S = (k+1)2^k - (2^{k+1} - 1)$. Dividing by $n$:

$$\frac{S}{n} = k - 1 + \frac{k}{n}$$

Since $k = \log_2(n+1)$, the average cost is $\Theta(\log n)$.

## 9. Recurrences

A recurrence defines a cost in terms of the cost of smaller inputs. Recursive algorithms produce them.

| Recurrence | Solution | Example |
|---|---|---|
| $T(n) = T(n-1) + c$ | $O(n)$ | recursive factorial |
| $T(n) = T(n-1) + cn$ | $O(n^2)$ | worst case of quicksort |
| $T(n) = T(n/2) + c$ | $O(\log n)$ | binary search |
| $T(n) = 2T(n/2) + cn$ | $O(n \log n)$ | mergesort |

The **master theorem** solves $T(n) = aT(n/b) + f(n)$, with $a \ge 1$ and $b > 1$. Compare $f(n)$ with $n^{\log_b a}$:

1. If $f(n)$ is polynomially smaller, then $T(n) = \Theta(n^{\log_b a})$.
2. If $f(n) = \Theta(n^{\log_b a})$, then $T(n) = \Theta(n^{\log_b a} \log n)$.
3. If $f(n)$ is polynomially larger (and $a f(n/b) \le c f(n)$ for some $c < 1$), then $T(n) = \Theta(f(n))$.

## 10. Proof tools

- **Use the definition:** to prove $f = O(g)$, find a suitable $c$ and $n_0$.
- **Chain inequalities:** if $a \le b$ and $b \le c$, then $a \le c$.
- **Counterexample:** one failing case disproves a "for all" claim.
- **Odd and even:** an odd number has the form $2m + 1$.
- **Induction:** prove the first case, then prove that case $k$ implies case $k+1$.

---

Practice questions for this chapter are in [Exercises.md](Exercises.md).
