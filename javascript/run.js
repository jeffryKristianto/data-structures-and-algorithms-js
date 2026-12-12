// Runs a chapter file in the terminal: node run.js [--watch|--debug] <chapter> <file>
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.join(__dirname, "chapters");

const chapters = fs.readdirSync(root).sort();

const filesOf = (chapter) =>
    fs
        .readdirSync(path.join(root, chapter))
        .filter((f) => /\.(js|mjs|ts)$/.test(f))
        .sort();

const fail = (message) => {
    console.error(message);
    process.exit(1);
};

const list = () => {
    console.log("Usage: npm start <chapter> <file>\n");
    for (const chapter of chapters) {
        console.log(chapter);
        for (const file of filesOf(chapter)) {
            console.log(`    ${file}`);
        }
    }
};

const args = process.argv.slice(2);
const flags = args.filter((a) => a.startsWith("--"));
const [number, name] = args.filter((a) => !a.startsWith("--"));

if (number === undefined) {
    list();
    process.exit(0);
}

const chapter = chapters.find((c) => parseInt(c, 10) === Number(number));
if (!chapter) {
    fail(`No chapter "${number}". Run "npm start" to list them.`);
}

const files = filesOf(chapter);
let file = [name, `${name}.js`, `${name}.mjs`, `${name}.ts`].find((f) =>
    files.includes(f)
);
if (!file && name) {
    // Fall back to a unique prefix, such as "02-08" for "02-08-what-does-it-do.js"
    const matches = files.filter((f) => f.startsWith(name));
    if (matches.length === 1) {
        file = matches[0];
    } else if (matches.length > 1) {
        fail(`"${name}" matches several files: ${matches.join(", ")}`);
    }
}
if (!file) {
    fail(
        `${name ? `No file "${name}"` : "Name a file"} in ${chapter}. ` +
            `Available: ${files.join(", ") || "none yet"}`
    );
}

const target = path.join(root, chapter, file);
let nodeArgs = [target];
if (flags.includes("--debug")) {
    nodeArgs = ["inspect", target];
} else if (flags.includes("--watch")) {
    nodeArgs = ["--watch", target];
}

const result = spawnSync(process.execPath, nodeArgs, { stdio: "inherit" });
process.exit(result.status ?? 1);
