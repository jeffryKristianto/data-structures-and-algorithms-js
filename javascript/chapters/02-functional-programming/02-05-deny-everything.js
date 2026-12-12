/*
 * Question 2.5: Deny everything
 *
 * Write a negate() higher-order function that, given a predicate, will
 * produce a complementary predicate that returns the opposite result.
 * For example, if you had an isAdult() function that checked whether its
 * argument was 21 or more, negate(isAdult) would check whether its argu-
 * ment was not 21 or more. (Tip: you may find this function useful for the
 * next two questions.)
 */

const negate = (predicate) => (... args) => {
    return !predicate(...args);
};

const isAdult = (age) => age >= 21;
const isMinor = negate(isAdult);

console.log(isMinor(30)); // false
console.log(isMinor(18)); // true
console.log(typeof isAdult);
console.log(typeof isMinor);

module.exports = negate;
