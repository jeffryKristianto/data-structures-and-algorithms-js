/*
 * Question 2.6: Every, some... none?
 *
 * Create a .none() method that will check whether no element of an array
 * satisfies a given predicate.
 */

Array.prototype.none = function (predicate) {
    for (const element of this) {
        if (predicate(element)) {
            return false;
        }
    }
    return true;
};

// even shorter
Array.prototype.none = function (predicate) {
    return !this.some(predicate);
};

console.log([1, 3, 5].none((x) => x % 2 === 0)); // true
console.log([1, 2, 5].none((x) => x % 2 === 0)); // false
console.log([].none((x) => x > 0)); // true
