/*
 * Question 2.2: Prepare for failure
 *
 * The chapter's addLogging() higher-order function does not handle the
 * wrapped function throwing an error. Change it so it still logs
 * correctly in that case, and so the error is not lost.
 */

const addLogging = (fn) => (...args) => {
    console.log("Entering ", fn.name, " with ", ...args);
    try {
        const toReturn = fn(...args);
        console.log("Exiting ", fn.name, " returning ", toReturn);
        return toReturn;
    } catch (error) {
        console.log("Exiting ", fn.name, " by throwing ", error.message);
        throw error;
    }
};

const sum2 = (a, b) => {
    console.log("Calculating...");
    return a + b;
};

const fail = (a) => {
    throw new Error(`cannot handle ${a}`);
};

addLogging(sum2)(22, 9);
// Entering sum2 with 22 9
// Calculating...
// Exiting sum2 returning 31

try {
    addLogging(fail)(1);
} catch (error) {
    console.log("Caught outside:", error.message);
}
// Expected: an "exiting" log that mentions the error, then the line above.
