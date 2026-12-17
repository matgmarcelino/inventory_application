import pool from "./pool.js";

export async function getVehiclesByPartId(partId) {
  const { rows } = await pool.query(
    `SELECT v.id, v.make, v.model, v.year_start, v.year_end
    FROM part_vehicle_fitment f
    JOIN vehicles v ON v.id = f.vehicle_id
    WHERE f.part_id = $1
    ORDER BY v.make, v.model, v.year_start`,
    [partId],
  );
  return rows;
}
