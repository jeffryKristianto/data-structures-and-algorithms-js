const isTautology = (fn, args = []) => {
    if (fn.length === args.length) {
        const result = !!fn(...args);
        if (!result) {
            console.log("Failed at", ...args);
        }

        return result;
    } else {
        return isTautology(fn, [...args, false]) && isTautology(fn, [...args, true]);
    }
}

const f = (x, y) => x || y || (!x && !y);
console.log(isTautology(f)); // true
const g = (x, y) => (x || (!x && y)) === (x || y);
console.log(isTautology(g)); // true
const h = (x, y, z) => !x || (x && z) || !y || (y && z) || z;
console.log(isTautology(h)); // false: Failed at true true false