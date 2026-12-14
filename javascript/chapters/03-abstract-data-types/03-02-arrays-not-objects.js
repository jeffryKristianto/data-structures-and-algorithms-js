/*
 * Question 3.2: Arrays, Not Objects
 *
 * Can you implement the bag ADT using arrays instead of objects? You
 * could represent the bag with an ordered array to make the greatest()
 * function implementation really speedy. Of course, add() should take
 * care of maintaining the order of the array.
 */

const newBag = () => [];

const isEmpty = (bag) => {
    if (!bag) {
        return true;
    }

    return bag.length === 0;
};

const find = (bag, value) => {
    return bag.includes(value);
};

const greatest = (bag) => {
    if (!bag || !bag.length) {
        return undefined;
    }

    return bag[bag.length - 1];
};

const add = (bag, value) => {
    for (let i = 0; i < bag.length; i++) {
        if (bag[i].localeCompare(value) >= 0) {
            bag.splice(i, 0, value);
            return bag;
        }
    }
    bag.push(value);
    return bag;
};

const remove = (bag, value) => {
    const index = bag.findIndex(v => v === value);

    if (index > -1) {
        bag.splice(index, 1);
    }

    return bag;
};

let b = newBag();
console.log(isEmpty(b)); // true

for (const value of ["HOME", "SWEET", "HOME", "THERE's", "NO"]) {
    b = add(b, value);
}

console.log(b); // in order, with "HOME" twice
console.log(find(b, "YES"), find(b, "NO")); // false true
console.log(greatest(b)); // THERE's
b = remove(b, "THERE's");
console.log(greatest(b)); // SWEET
