const memoize = (fn) => {
    const cache = {};
    return (...args) => {
        const strX = JSON.stringify(args);
        return strX in cache ? cache[strX] : (cache[strX] = fn(...args));
    };
};

module.exports = { memoize };