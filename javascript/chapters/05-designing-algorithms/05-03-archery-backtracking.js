/*
 * Question 5.3: Archery Backtracking
 *
 * Sam Loyd devised another puzzle (see Figure 5-17) similar to the
 * Squarest Game on the Beach that you solved earlier in this chapter. In
 * this puzzle, you need to get 100 points by aiming arrows at the target.
 * The important difference is that in this puzzle, you can hit a ring
 * two or more times, while in the other problem you could drop a doll
 * only once.
 *
 * Figure 5-17: Another classic puzzle by Sam Loyd, where players must get
 * exactly 100 points with their arrows (public domain)
 * (The picture shows "The Archery Puzzle by Sam Loyd" with a target whose
 * rings read 19, 17, 23, 24, 39, 40, from the outer ring to the bull's-eye.)
 *
 * Can you modify the backtracking algorithm to deal with this variation?
 * And, even with the differences, can you still use the solve() function
 * that you used for the other puzzle to find the solution?
 */

// The solve() from squarest.js, for reference:
// const solve = (goal, standing, score = 0, dropped = []) => {
//     if (score === goal) {
//         return dropped;
//     } else if (score > goal || standing.length === 0) {
//         return null;
//     } else {
//         const chosen = standing[0];
//         const others = standing.slice(1);
//         return solve(goal, others, score + chosen, [...dropped, chosen]) || solve(goal, others, score, dropped);
//     }
// };

// Part 2: the original solve(), imported unchanged from squarest.js
const { solve } = require("./squarest");

// Your solution:
const archery = (goal, standing, score = 0, dropped = []) => {
    if (score === goal) {
        return dropped;
    } else if (score > goal || standing.length === 0) {
        return null;
    } else {
        const chosen = standing[0];
        const othersRepeated = standing;
        const othersExclusive = standing.slice(1);
        return archery(goal, othersExclusive, score, dropped)
            || archery(goal, othersRepeated, score + chosen, [...dropped, chosen]);
    }
};

const circlesExclusive = [19, 17, 23, 24, 39, 40];
let goal = 38

console.log(archery(goal, circlesExclusive));

goal = 100;
const valueCopiesMap = circlesExclusive.map(v => { 
    let object = {};
    object[v] = Math.floor(goal / v);
    return object;
});
const circleRepeateds = valueCopiesMap.flatMap(v => {

    let repeated = []
    const [[ring, copies]] = Object.entries(v);
    for (let i = 1; i <= copies; i++) {
        repeated.push(Number(ring));
    }

    return repeated;
});

console.log(circleRepeateds);
console.log(solve(goal, circleRepeateds));