// Largest value a Postgres INTEGER column can hold.
export const MAX_INT = 2_147_483_647;

// Form fields arrive as strings, but a repeated field arrives as an array.
// Anything that isn't a string is treated as empty.
export function text(value) {
  return typeof value === "string" ? value.trim() : "";
}

// True for a string that can be used as an INTEGER primary key. Postgres
// throws on anything else, so check before it reaches a query.
export function isValidId(value) {
  return (
    typeof value === "string" &&
    /^\d+$/.test(value) &&
    Number(value) >= 1 &&
    Number(value) <= MAX_INT
  );
}
