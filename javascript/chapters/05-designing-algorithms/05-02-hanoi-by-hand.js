/*
 * Question 5.2: Hanoi by Hand
 *
 * The recursive algorithm for the Towers of Hanoi is good for computers,
 * but not so much for normal human beings. Can you design a simple
 * algorithm to solve the puzzle that doesn't involve recursion?
 */

// Your algorithm, in words:
//
// Alternate between two kinds of move until all 2^n - 1 moves are done:
//
//   Odd moves (1st, 3rd, 5th, ...): move the smallest disk (disk 1) one peg
//   along a fixed circle. The circle depends on the number of disks:
//       n is odd:   origin -> destination -> extra -> origin -> ...
//       n is even:  origin -> extra -> destination -> origin -> ...
//
//   Even moves (2nd, 4th, 6th, ...): look at the two pegs that do NOT hold
//   disk 1. Exactly one move between them is legal: the smaller of their
//   top disks goes onto the other peg (or onto an empty peg).
//
// Why it works: disk 1 moves every other turn, and the other turns are
// forced, so there is never a decision to make and nothing to remember
// except the pegs themselves.

// Your implementation (no recursion), printing the same moves as hanoi.js:
const towersIterative = (disks, origin, extra, destination) => {
    // Each peg is a stack of disk numbers; the top disk is the last element.
    const pegs = {
        [origin]: Array.from({ length: disks }, (_, i) => disks - i),   // [disks, ..., 2, 1]
        [extra]: [],
        [destination]: [],
    };

    console.log(pegs)

    // The circle that disk 1 follows (see the rule above).
    const circle = disks % 2 === 0
        ? [origin, extra, destination]
        : [origin, destination, extra];
    let smallestAt = 0;   // index in `circle` of the peg that holds disk 1

    const move = (from, to) => {
        const disk = pegs[from].pop();
        pegs[to].push(disk);
        console.log(`Move disk ${disk} from ${from} to ${to}`);
    };

    const totalMoves = 2 ** disks - 1;
    for (let step = 1; step <= totalMoves; step++) {
        if (step % 2 === 1) {
            // Odd step: move disk 1 to the next peg on the circle.
            const from = circle[smallestAt];
            smallestAt = (smallestAt + 1) % 3;
            move(from, circle[smallestAt]);
        } else {
            // Even step: the only legal move between the two pegs without disk 1.
            const [a, b] = circle.filter((peg) => peg !== circle[smallestAt]);
            const topA = pegs[a].at(-1);
            const topB = pegs[b].at(-1);
            if (topB === undefined || topA < topB) {
                move(a, b);   // b is empty, or a's top disk is smaller
            } else {
                move(b, a);   // a is empty, or b's top disk is smaller
            }
        }
    }
};

towersIterative(3, "A", "B", "C");

