/*
 * Question 3.3: Extra Operations
 *
 * Only a few extra operations for a bag were described in this chapter,
 * but for some applications, you might need added or changed
 * operations; can you think of any?
 */

// Your ideas (operation, what it does, when you would need it):
// ┌──────────────┬───────────────────────────────┬───────────────────────────────────────┐
// │  Operation   │         What it does          │              Example use              │
// ├──────────────┼───────────────────────────────┼───────────────────────────────────────┤
// │ clear        │ Empties the bag               │ Reset a shopping cart                 │
// ├──────────────┼───────────────────────────────┼───────────────────────────────────────┤
// │ removeAll    │ Removes every copy of a value │ Drop a product from the cart entirely │
// ├──────────────┼───────────────────────────────┼───────────────────────────────────────┤
// │ count(value) │ How many copies there are     │ Quantity of one item                  │
// ├──────────────┼───────────────────────────────┼───────────────────────────────────────┤
// │ size         │ Total number of items         │ Cart badge                            │
// ├──────────────┼───────────────────────────────┼───────────────────────────────────────┤
// │ union(a, b)  │ Combines two bags             │ Merge a guest cart into a user's cart │
// └──────────────┴───────────────────────────────┴───────────────────────────────────────┘

// Implement one or two of them here.
const clear = (bag) => {    
    bag.length = 0;

    return bag;
};

const removeAll = (bag, value) => {
    const first = bag.indexOf(value);
    if (first > -1) {
        bag.splice(first, bag.lastIndexOf(value) - first + 1);
    }
    
    return bag;
};
