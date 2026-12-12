# Chapter 2: Functional Programming in JavaScript

Starts on book page 23.

| Section | Page |
|---|---|
| Why Use Functional Programming? | 24 |
| JavaScript as a Functional Language | 25 |

## Terms

### Core ideas

| Term | Meaning | Page |
|---|---|---|
| Functional programming (FP) | A style that builds programs out of functions | 23 |
| Object-oriented programming (OOP) | A style that builds programs out of objects holding data and methods | 23 |
| Declarative programming | Saying *what* you want | 26 |
| Imperative programming | Spelling out *how*, step by step | 26 |

### Kinds of functions

| Term | Meaning | Page |
|---|---|---|
| First-class objects | Functions can be stored, passed and returned like other values | 25 |
| Higher-order function | Takes a function, returns a function, or both | 25, 30 |
| First-order function | Neither takes nor returns a function | 25 |
| Callback | A function you pass in to be called later | 30 |
| Predicate | A function that returns `true` or `false` | 27 |
| Wrapping | Adding behavior around a function without editing it, like `addLogging` | 30 |
| Memoizing | Caching results so repeat calls are faster | 30 |
| Accumulator | The running result inside `.reduce()` | 29 |

### Purity and side effects

| Term | Meaning | Page |
|---|---|---|
| Pure function | Output depends only on its arguments, with no side effects | 32 |
| Impure function | Breaks either of those rules | 32–33 |
| Side effect | A change visible outside the function, including console output | 32 |
| Global state | Data outside the function, shared with other code | 32 |
| Inner state | Data a function or object keeps between calls | 32 |
| Mutating arguments | Changing an object or array that was passed in | 33 |
| Mutator method | A method that changes its array, such as `.sort()` or `.pop()` | 33 |
| Pass by value / by reference | Whether a function gets a copy, or access to the original object | 33 |
| Injection | Passing an impure helper in as an argument, so the caller controls it | 34 |

### Code quality

| Term | Meaning | Page |
|---|---|---|
| Modular | Split into independent parts | 24 |
| Separation of concerns | Each part handles its own job, with little overlap | 24 |
| Cohesive | Things in a module belong together | 24 |
| Loosely coupled | Changing one part rarely forces changes in others | 24 |
| Unit testing | Checking each piece on its own | 24 |
| Mock function | A stand-in for a real function during tests | 34 |


## Exercises Takeaway

### 2.1 Pure or impure?
- **What I did:** answered "impure" because the function depends on a variable outside it. That was correct.
- **Learned:** purity means depending only on the arguments and having no side effects. A `const` makes the function behave purely in practice, and `Math.PI` avoids the question.

### 2.2 Prepare for failure
- **What I did:** added `try`/`catch`, but only logged the error, so the caller never saw it.
- **Learned:** a wrapper must behave like the original. After logging, rethrow with `throw error`.

### 2.3 You got time?
- **What I did:** rethrew the error correctly, but did not return the result, and printed clock times instead of a duration.
- **Learned:** return what `fn` returns. Measure elapsed time by subtracting two `performance.now()` values.

### 2.4 Parsing problem
- **What I did:** knew what `map()` passes, but needed guidance. I first thought a number was valid if it was a power of the radix.
- **Learned:**
    - `map()` passes the index, which `parseInt` reads as the radix.
    - Valid digits for radix `r` are `0` to `r - 1`. Radix 0 means the default, and radix 1 is not allowed.
    - `parseInt` stops at the first invalid digit and keeps what it has read.

### 2.5 Deny everything
- **What I did:** wrote a working `negate` on the first try, taking only one argument.
- **Learned:** `(predicate) => (...args)` is a function that returns a function, and the inner one remembers `predicate` (a closure). Use `...` twice: `(...args)` gathers the arguments and `predicate(...args)` spreads them.

### 2.6 Every, some... none?
- **What I did:** reused the two-arrow shape from `negate`, and used an arrow function, so `this` was not the array.
- **Learned:**
    - A method that needs `this` must be a `function`, not an arrow.
    - `forEach` cannot stop early. `for...of` with `return`, or `.some()`, can.

### 2.7 No some, no every
- **What I did:** first compared the result of `find` with 0, and looped in `myEvery` without using the element.
- **Learned:**
    - `find` returns the element; `findIndex` returns the position, or `-1`.
    - "Every element passes" means "no element fails".
    - On an empty array, "some" is `false` and "every" is `true`.
    - Forgetting the dots in `predicate(...args)` passes one array instead of the arguments.

### 2.8 What does it do?
- **What I did:** predicted the output correctly.
- **Learned:** `map()` passes three arguments, but `Boolean` uses only the first. Falsy values are `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` and `NaN`.

### Habits to keep
- Test cases that could break the code, such as `[-2]` or an empty array. A correct output can be luck.
- Run the file again after every change, including small cleanups.
