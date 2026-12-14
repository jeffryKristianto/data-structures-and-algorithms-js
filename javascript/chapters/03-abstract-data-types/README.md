# Chapter 3: Abstract Data Types

Starts on book page 37.

| Section | Page |
|---|---|
| The Theory | 38 |
| Implementing an ADT | 40 |


## Exercises Takeaway

### Implementing the bag (classes, mutable and immutable functions)
- **What I did:** built the bag three ways. In the immutable version, `add` first lowered the count instead of raising it. In `bag-func.js`, `remove` uses `this.count` instead of `bag.count`.
- **Learned:**
    - A plain function receives the bag as an argument, so update `bag`, not `this`.
    - A test can pass while the data is wrong. `isEmpty` only checked for `0`, so a negative count went unnoticed.

### 3.1 Chaining calls
- **What I did:** added `return this` to `add` and `remove`, correct on the first try.
- **Learned:**
    - A method can be chained when it returns the object. Put `return this` where every path reaches it.
    - `value in this.data` also finds inherited names such as `toString`. `Object.hasOwn` does not.

### 3.2 Arrays, not objects
- **What I did:** first pushed to the end without keeping order, and `greatest` picked the longest string. My next `add` ran out of memory.
- **Learned:**
    - In an ordered array, the greatest value is the last one, so no searching is needed.
    - Inserting inside a loop without leaving it repeats forever, because the array keeps growing. `return` right after `splice`.
    - Also handle a value larger than everything, with `push` after the loop.

### 3.3 Extra operations
- **What I did:** wrote `clear` and `removeAll`, then listed more ideas.
- **Learned:** in an ordered array, equal values sit together, so one `splice` can remove all of them.

### 3.4 Wrong operations
- **What I did:** compared throwing an exception with returning a special value, and chose the special value for `remove`.
- **Learned:**
    - An exception cannot be silently ignored, but an uncaught one stops the program.
    - A special value is simple, but the caller can forget to check it, and it may not say why it failed.
    - Returning `true` or `false` gives up chaining.

### 3.5 Ready, set...
- **What I did:** built `MySet` on an ordered array. At first `remove` removed nothing, `isEmpty` was always `false`, and one path in `add` broke chaining.
- **Learned:**
    - A set differs from a bag by ignoring repeated values.
    - `isEmpty` must check `this.data.length`, not the array itself.
    - Every path of a chainable method must return `this`.
    - Writing what each operation returns first helps to catch these mistakes.

### Habits to keep
- Check that expected-output comments describe correct behavior, not just what the code prints.
- Test empty, missing and out-of-order cases.
