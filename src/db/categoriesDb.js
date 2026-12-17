import pool from "./pool.js";

export async function getCategories() {
  const { rows } = await pool.query(`
    SELECT c.id, c.name, COUNT(p.id)::int AS part_count
    FROM categories c
    LEFT JOIN parts p ON p.category_id = c.id
    GROUP BY c.id, c.name
    ORDER BY c.name
  `);
  return rows;
}

export async function getCategoryById(id) {
  const { rows } = await pool.query(
    `SELECT c.id, c.name, COUNT(p.id)::int AS part_count
    FROM categories c
    LEFT JOIN parts p ON p.category_id = c.id
    WHERE c.id = $1
    GROUP BY c.id`,
    [id],
  );
  return rows[0] ?? null;
}

export async function getAllCategoryParts(category) {
  const { rows } = await pool.query(
    `SELECT p.id, p.name, p.price, p.quantity, b.name AS brand
    FROM parts p
    JOIN brands b ON b.id = p.brand_id
    WHERE p.category_id = $1
    ORDER BY p.name`,
    [category.id],
  );
  return rows;
}

export async function insertCategory(category) {
  const { rows } = await pool.query(
    `INSERT INTO categories (name) VALUES ($1) 
    ON CONFLICT (name) DO NOTHING
    RETURNING *`,
    [category.name.trim()],
  );
  return rows[0] ?? null;
}

export async function updateCategoryName(category) {
  const { rows } = await pool.query(
    `UPDATE categories
    SET name = $1
    WHERE id = $2
      AND NOT EXISTS (
        SELECT 1 FROM categories WHERE name = $1 AND id <> $2
      )
    RETURNING *`,
    [category.name.trim(), category.id],
  );

  return rows[0] ?? null;
}

export async function deleteCategory(category) {
  const { rows } = await pool.query(
    `DELETE FROM categories
    WHERE id = $1
      AND NOT EXISTS (
        SELECT 1 FROM parts WHERE category_id = $1
      )
    RETURNING *`,
    [category.id],
  );

  return rows[0] ?? null;
}
