import assert from "node:assert/strict";
import { test } from "node:test";
import { greet } from "./greet.js";

test("greet says hello to the given name", () => {
  assert.equal(greet("Ada"), "Hello, Ada!");
});
