import pool from "../db/pool.js";

export async function getAllParts() {
  const { rows } = await pool.query(
    `SELECT p.id, p.name, p.price, p.quantity, b.name AS brand, c.name AS category
    FROM parts p
    JOIN brands b ON b.id = p.brand_id
    JOIN categories c ON c.id = p.category_id
    ORDER BY p.name`,
  );
  return rows;
}

export async function getPartById(id) {
  const { rows } = await pool.query(
    `SELECT p.*, b.name AS brand, c.name AS category
    FROM parts p
    JOIN brands b ON b.id = p.brand_id
    JOIN categories c ON c.id = p.category_id
    WHERE p.id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

// Returns null if a part with the same name already exists, matching the
// duplicate-name rule in updatePart.
export async function insertNewPart(part) {
  const { rows } = await pool.query(
    `INSERT INTO parts (name, price, quantity, category_id, brand_id)
    SELECT $1, $2::numeric, $3::integer, $4::integer, $5::integer
    WHERE NOT EXISTS (SELECT 1 FROM parts WHERE name = $1)
    RETURNING *`,
    [
      part.name.trim(),
      part.price,
      part.quantity,
      part.category_id,
      part.brand_id,
    ],
  );
  return rows[0] ?? null;
}

export async function deletePart(id) {
  const { rows } = await pool.query(
    `DELETE FROM parts WHERE id = $1 RETURNING *`,
    [id],
  );
  return rows[0] ?? null;
}

export async function updatePart(part) {
  const { rows } = await pool.query(
    `UPDATE parts
    SET name = $1, price = $2, quantity = $3, category_id = $4, brand_id = $5
    WHERE id = $6
      AND NOT EXISTS (
        SELECT 1 FROM parts WHERE name = $1 AND id <> $6
      )
    RETURNING *`,
    [
      part.name.trim(),
      part.price,
      part.quantity,
      part.category_id,
      part.brand_id,
      part.id,
    ],
  );
  return rows[0] ?? null;
}
