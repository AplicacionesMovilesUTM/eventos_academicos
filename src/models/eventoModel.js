const pool = require('../config/database');

const SELECT_EVENTO_FIELDS = `SELECT id,
            nombre,
            descripcion,
            DATE_FORMAT(fecha, '%Y-%m-%d') AS fecha,
            TIME_FORMAT(hora, '%H:%i:%s') AS hora,
            lugar,
            tipo,
            estado
     FROM eventos`;

async function findAll() {
  const [rows] = await pool.query(
    `${SELECT_EVENTO_FIELDS} ORDER BY fecha ASC, hora ASC`,
  );

  return rows;
}

async function findById(id) {
  const [rows] = await pool.query(`${SELECT_EVENTO_FIELDS} WHERE id = ?`, [id]);

  return rows[0] || null;
}

async function create(data) {
  const [result] = await pool.query(
    `INSERT INTO eventos (nombre, descripcion, fecha, hora, lugar, tipo, estado)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      data.nombre,
      data.descripcion,
      data.fecha,
      data.hora,
      data.lugar,
      data.tipo,
      data.estado,
    ],
  );

  return result.insertId;
}

async function update(id, data) {
  const [result] = await pool.query(
    `UPDATE eventos
     SET nombre = ?,
         descripcion = ?,
         fecha = ?,
         hora = ?,
         lugar = ?,
         tipo = ?,
         estado = ?
     WHERE id = ?`,
    [
      data.nombre,
      data.descripcion,
      data.fecha,
      data.hora,
      data.lugar,
      data.tipo,
      data.estado,
      id,
    ],
  );

  return result.affectedRows;
}

async function remove(id) {
  const [result] = await pool.query('DELETE FROM eventos WHERE id = ?', [id]);

  return result.affectedRows;
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};
