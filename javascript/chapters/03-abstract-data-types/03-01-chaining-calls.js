/*
 * Question 3.1: Chaining Calls
 *
 * Modify the Bag methods so you can chain additions in the following
 * fashion:
 *
 *     const b = new Bag();
 *     b.add("HOME").add("HOME");
 *     b.add("SWEET").add("SWEET").add("HOME");
 *
 * You should also be able to chain removals and other operations,
 * such as the following, that would remove two values and then test
 * whether the bag becomes empty:
 *
 *     b.remove("NO").remove("HOME").isEmpty();
 */

// Your class from bag-class.js. Modify it.
class Bag {
    count = 0;
    data = {};

    isEmpty() {
        return this.count === 0;
    }

    find(value) {
        return Object.hasOwn(this.data, value);
    }

    greatest() {
        return this.isEmpty() ? undefined : Object.keys(this.data).sort().pop();
    }

    add(value) {
        this.count++;
        if (this.find(value)) {
            this.data[value]++;
        } else {
            this.data[value] = 1;
        }

        return this;
    }

    remove(value) {
        if (this.find(value)) {
            this.count--;
            if (this.data[value] > 1) {
                this.data[value]--;
            } else {
                delete this.data[value];
            }
        }

        return this;
    }
}

const b = new Bag();
b.add("HOME").add("HOME");
b.add("SWEET").add("SWEET").add("HOME");

console.log(b.remove("NO").remove("HOME").isEmpty()); // false
console.log(b.count); // 4
