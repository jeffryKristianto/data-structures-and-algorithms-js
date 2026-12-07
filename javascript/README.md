# Data Structures and Algorithms practice

Study project for Federico Kereki's *Data Structures and Algorithms in JavaScript*.
It runs in the terminal with Node.js (22 or newer) and has no dependencies, so there
is nothing to install.

## Commands

Run these from this `javascript/` folder.

| Command | Does |
|---|---|
| `npm start` | List chapters and their files |
| `npm start 10 stack.demo` | Run one file |
| `npm run watch 10 stack.demo` | Re-run on every save (Ctrl+C to stop) |
| `npm run debug 10 stack.demo` | Debug in the terminal |
| `npm test` | Run every `*.test.js` file |

You can also run a file directly: `node chapters/10-lists/stack.demo.js`.

## Debugger basics

Put `debugger;` on a line where you want to pause, start `npm run debug`, then type:

| Key | Does |
|---|---|
| `c` | Continue to the next pause |
| `n` | Next line |
| `s` | Step into a function |
| `o` | Step out of a function |
| `repl` | Inspect variables (Ctrl+C to leave) |
| `.exit` | Quit |

## Adding your own code

Each folder in `chapters/` has a `README.md` listing the book sections. For each
topic, follow the example in `chapters/10-lists/`:

- `name.js`: the data structure or algorithm, exported with `module.exports`
- `name.demo.js`: prints results with `console.log`
- `name.test.js`: checks results with `node:test`

The book's own source is in `../resources/`, if you want to compare after writing yours.
