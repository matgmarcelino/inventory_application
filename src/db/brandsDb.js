import pool from "./pool.js";

export async function getBrandById(id) {
  const { rows } = await pool.query(`SELECT * FROM brands WHERE id = $1`, [id]);
  return rows[0] ?? null;
}

export async function getBrands() {
  const { rows } = await pool.query("SELECT * FROM brands");
  return rows;
}
