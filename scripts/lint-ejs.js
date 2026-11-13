// Checks EJS templates for syntax errors in their embedded JavaScript.
// Usage: node scripts/lint-ejs.js [files...]   (no args = every .ejs file in the repo)
//
// A wrapper around ejs-lint, because its CLI reads stdin (and hangs) when a
// glob matches nothing, e.g. before the project has any templates.
import { globSync, readFileSync } from "node:fs";
import ejsLint from "ejs-lint";

const files =
  process.argv.length > 2
    ? process.argv.slice(2)
    : globSync("**/*.ejs", {
        exclude: (path) => path === "node_modules" || path === ".git",
      });

let failed = false;
for (const file of files) {
  const err = ejsLint(readFileSync(file, "utf8"));
  if (err) {
    failed = true;
    console.error(`${file}:${err.line}:${err.column} ${err.message}`);
  }
}

if (failed) process.exit(1);
