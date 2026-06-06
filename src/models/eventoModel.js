const pool = require('../config/database');

async function findAll() {
  const [rows] = await pool.query(
    `SELECT id,
            nombre,
            descripcion,
            DATE_FORMAT(fecha, '%Y-%m-%d') AS fecha,
            TIME_FORMAT(hora, '%H:%i:%s') AS hora,
            lugar,
            tipo,
            estado
     FROM eventos
     ORDER BY fecha ASC, hora ASC`,
  );

  return rows;
}

module.exports = {
  findAll,
};
