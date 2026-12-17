# node-template

A minimal Node.js web starter written in plain JavaScript (ES modules). No build step.

- **HTTP**: [Express 5](https://expressjs.com)
- **Views**: [EJS](https://ejs.co) templates in `src/views/`
- **Database**: PostgreSQL via [`pg`](https://node-postgres.com) (node-postgres)
- **File paths**: Node's built-in `node:path` (nothing to install)

## Requirements

- Node.js 24.2 or newer (`node --version`)
- A PostgreSQL server, needed only by routes that touch the database (`/health`)

## Getting started

```bash
npm install              # install dependencies and dev tools
cp .env.example .env     # then set DATABASE_URL to your Postgres server
npm run dev              # start on http://localhost:3000, restart on save
```

## Routes

| Route              | What it does                                           |
| ------------------ | ------------------------------------------------------ |
| `GET /`            | Renders `views/index.ejs`                              |
| `GET /hello/:name` | Same page, greeting `:name` (shows route params)       |
| `GET /health`      | Runs `SELECT 1`; returns 200, or 503 if the DB is down |

## Scripts

| Command          | What it does                                               |
| ---------------- | ---------------------------------------------------------- |
| `npm start`      | Run `src/app.js`                                           |
| `npm run dev`    | Run and restart automatically when you save a file         |
| `npm test`       | Run all `*.test.js` files with Node's built-in test runner |
| `npm run lint`   | Find likely bugs with Biome; check `.ejs` template syntax  |
| `npm run format` | Auto-format JS/JSON with Biome and `.ejs` with Prettier    |
| `npm run check`  | Lint + format check + tests (run before committing)        |

## Project layout

```
src/
  app.js          entry point: Express app (routes, middleware, error pages)
                  and app.listen() to start the server
  app.test.js     route tests, using a fake db (no Postgres needed)
  db.js           Postgres connection pool (pg)
  views/          EJS templates; partials/ holds shared snippets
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
- **Adding a route**: add `app.get(...)`/`app.post(...)` in `src/app.js`, above the
  404 handler. Handlers can be `async`; if one throws, the error page is shown (500).
  Render a view with `res.render("name", data)`; JSON and form bodies are in `req.body`.
- **Querying Postgres**: `import { query } from "./db.js"` then
  `const { rows } = await query("SELECT * FROM users WHERE id = $1", [id]);`
  Always pass values as `$1, $2...` params, never by building the SQL string yourself.
- **In templates, `<%= %>` escapes HTML and `<%- %>` does not.** Use `<%- %>` only
  for `include(...)` or HTML you trust.
- **Secrets go in `.env`**, which git ignores. Put the variable names (without real values)
  in `.env.example` so others know what to set.
- **EJS templates are checked on save in VS Code.** Install the recommended
  extensions when prompted. Prettier formats `.ejs` files on save, and Run on Save
  runs `scripts/lint-ejs.js` on the saved file (errors show in the Output panel
  under "Run On Save"). Biome does not handle `.ejs` files.
