# node-template

A minimal Node.js starter written in plain JavaScript (ES modules). No build step.

## Requirements

- Node.js 24 or newer (`node --version`)

## Getting started

```bash
npm install              # install dev tools (Biome, Prettier, ejs-lint)
cp .env.example .env     # optional: set your own environment variables
npm start                # run the app
```

## Scripts

| Command          | What it does                                               |
| ---------------- | ---------------------------------------------------------- |
| `npm start`      | Run `src/index.js`                                         |
| `npm run dev`    | Run and restart automatically when you save a file         |
| `npm test`       | Run all `*.test.js` files with Node's built-in test runner |
| `npm run lint`   | Find likely bugs with Biome; check `.ejs` template syntax  |
| `npm run format` | Auto-format JS/JSON with Biome and `.ejs` with Prettier    |
| `npm run check`  | Lint + format check + tests (run before committing)        |

## Project layout

```
src/
  index.js        entry point
  greet.js        example module
  greet.test.js   example test (tests live next to the code they test)
.env.example      template for environment variables (copy to .env)
biome.json        lint + format settings (JS, JSON)
.prettierrc.json  format settings for .ejs templates
scripts/
  lint-ejs.js     syntax check for .ejs templates
```

## Things to know

- **The project uses ES modules** (`"type": "module"` in `package.json`), so use
  `import`/`export`, not `require`.
- **Relative imports need the file extension**: `import { greet } from "./greet.js";`
- **Secrets go in `.env`**, which git ignores. Put the variable names (without real values)
  in `.env.example` so others know what to set.
- **EJS templates are checked on save in VS Code.** Install the recommended
  extensions when prompted. Prettier formats `.ejs` files on save, and Run on Save
  runs `scripts/lint-ejs.js` on the saved file (errors show in the Output panel
  under "Run On Save"). Biome does not handle `.ejs` files.
