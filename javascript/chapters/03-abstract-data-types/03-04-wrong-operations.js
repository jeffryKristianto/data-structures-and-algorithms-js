/*
 * Question 3.4: Wrong Operations
 *
 * When defining an ADT, how could you specify error results, such as
 * possibly throwing an exception or returning some kind of special
 * value?
 */

// Your answer:
// An ADT definition should say what each operation does when it fails.
//
// Option A, throw: good because it has clean code, the normal path needs no error checks, 
// the message explains what went wrong, and the error can't be silently ignored, bad because developer might 
// forget to add try/catch and also try/catch should be used under extraordinary error and hence the name is exception. 
// Removing an element that does not exist seems ordinary and shouldn't be harmful.
// 
// Option B, special value: good because it is simple, bad because we might not know why it fails and the developer 
// might forget to check if the operation is successful or not.
//
// For remove() I would choose return a special value because for simple operation, using try/catch seems overkill. 
// A good scenario for try/catch would be operation that relies on outside system (e.g. API call)

// Try each approach on an operation that can fail, such as removing a
// value that is not in the bag.
const newBag = () => [];

// A: throw an exception
const removeOrThrow = (bag, value) => {
    const index = bag.indexOf(value);
    if (index === -1) {
        throw new Error(`${value} is not in the bag`);
    }
    bag.splice(index, 1);
    return bag;
};

// B: return a special value
const removeOrFalse = (bag, value) => {
    const index = bag.indexOf(value);
    if (index === -1) {
        return false;
    }
    bag.splice(index, 1);
    return true;
};

console.log(removeOrFalse(["A"], "Z"));
console.log(removeOrFalse(["A"], "A"));

try {
    removeOrThrow(["A"], "Z");
} catch (error) {
    console.log(error.message);
}

removeOrThrow(["A"], "Z"); // no try: program will terminate
console.log("still running?"); // won't be executed