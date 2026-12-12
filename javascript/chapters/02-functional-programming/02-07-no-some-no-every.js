/*
 * Question 2.7: No some, no every
 *
 * Write the equivalents of .some() and .every() based on .find() or
 * .findIndex() .
 */

const mySome = (arr, predicate) => arr.findIndex(predicate) >= 0;

const negate = (predicate) => (...args) => {
    return !predicate(...args);
};

const myEvery = (arr, predicate) => arr.findIndex(negate(predicate)) === -1;

const isEven = (x) => x % 2 === 0;

console.log(mySome([1, 2, 3], isEven)); // true
console.log(mySome([1, 3, 5], isEven)); // false
console.log(myEvery([2, 4, 6], isEven)); // true
console.log(myEvery([2, 3, 6], isEven)); // false
console.log(mySome([], isEven), myEvery([], isEven)); // false true
console.log(mySome([-2], isEven)); // true
