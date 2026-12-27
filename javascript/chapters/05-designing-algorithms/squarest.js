const solve = (goal, standing, score = 0, dropped = []) => {
    if (score === goal) {
        return dropped;
    } else if (score > goal || standing.length === 0) {
        return null;
    } else {
        const chosen = standing[0];
        const others = standing.slice(1);
        return solve(goal, others, score + chosen, [...dropped, chosen]) || solve(goal, others, score, dropped);
    }
};

// Only run the demo when this file is run directly, not when it is imported.
if (require.main === module) {
    console.log(solve(50, [15, 9, 30, 21, 19, 3, 12, 6, 25, 27]));
}

module.exports = { solve };

