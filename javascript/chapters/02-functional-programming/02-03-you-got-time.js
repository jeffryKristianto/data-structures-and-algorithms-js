/*
 * Question 2.3: You got time?
 *
 * Write addTiming(fn), a higher-order function that returns a function
 * behaving like fn but also logs how long each call took. Handle the
 * case where fn throws, as in question 2.2.
 */

const addTiming = (fn) => (...args) => {
    const start = performance.now();
    try {
        const result = fn(...args);
        console.log(`${fn.name} returned after ${(performance.now() - start).toFixed(3)} ms`);
        return result;
    } catch (error) {
        console.log(`${fn.name} threw after ${(performance.now() - start).toFixed(3)} ms: ${error.message}`);
        throw error;
    }
};

const slowSum = (a, b) => {
    for (let i = 0; i < 1e7; i++);
    return a + b;
};

const fail = () => {
    throw new Error("boom");
};

console.log(addTiming(slowSum)(22, 9)); // logs the time taken, then 31

try {
    addTiming(fail)();
} catch (error) {
    console.log("Caught outside:", error.message);
}
// Expected: the time is still logged, and the error still reaches here.
