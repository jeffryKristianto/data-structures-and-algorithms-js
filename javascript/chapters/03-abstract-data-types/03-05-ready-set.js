/*
 * Question 3.5: Ready, Set . . .
 *
 * In this chapter, we discussed a bag, but in later chapters, we'll work
 * with sets, which don't allow repeated values. Can you think ahead and
 * whip up an appropriate ADT?
 */

// Your ADT definition (operations and what each one returns):
// add(value)    -> the set; does nothing if value is already there
// remove(value) -> the set; does nothing if value is missing
// find(value)   -> true or false
// count()    -> number of values
// isEmpty()  -> true or false
// greatest() -> the last value in order, or undefined if the set is empty

// Then implement it. It is named MySet so it does not hide the built-in Set.
class MySet {
    data = [];

    count() {
        return this.data.length;
    }

    isEmpty() {
        return this.data.length === 0;
    }

    find(value) {
        return this.data.includes(value);
    }

    greatest() {
        return this.data[this.data.length - 1];
    }

    add(value) {
        if (this.find(value)) {
            return this;
        }

        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i].localeCompare(value) >= 0) {
                this.data.splice(i, 0, value);
                return this;
            }
        }
        this.data.push(value);
        return this;
    }

    remove(value) {
        const index = this.data.findIndex(v => v === value);
        if (index > -1) {
            this.data.splice(index, 1);
        }

        return this;
    }
}

const s = new MySet();
s.add("HOME").add("HOME"); // ["HOME"]
s.add("SWEET").add("SWEET").add("HOME"); // ["HOME", "SWEET"]

console.log(s.remove("NO").remove("HOME").isEmpty()); // false
console.log(s.count()); // 1
console.log(s); // MySet { data: [ 'SWEET' ] }


console.log(new MySet().isEmpty());                          // true
console.log(new MySet().add("A").remove("A").isEmpty());     // true
console.log(new MySet().add("B").add("A").add("C").count()); // 3
