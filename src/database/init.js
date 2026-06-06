const pool = require('../config/database');

async function initializeDatabase() {
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS eventos (
      id INT NOT NULL AUTO_INCREMENT,
      nombre VARCHAR(20) DEFAULT NULL,
      descripcion VARCHAR(50) DEFAULT NULL,
      fecha DATE NOT NULL,
      hora TIME NOT NULL,
      lugar VARCHAR(25) DEFAULT NULL,
      tipo ENUM('Fiesta','Seminario','Catedra','Olimpiadas') NOT NULL,
      estado ENUM('Programado','Finalizado') NOT NULL,
      PRIMARY KEY (id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci
  `);

  const [rows] = await pool.execute('SELECT COUNT(*) AS total FROM eventos');

  if (rows[0].total === 0) {
    await pool.query(
      `INSERT INTO eventos (nombre, descripcion, fecha, hora, lugar, tipo, estado) VALUES
        ('IA 2026', 'Conferencia sobre IA', '2026-09-10', '09:00:00', 'Auditorio A', 'Seminario', 'Programado'),
        ('Hackathon', 'Competencia de programacion', '2026-09-15', '08:00:00', 'Laboratorio 1', 'Olimpiadas', 'Programado'),
        ('Redes', 'Fundamentos de redes', '2026-09-20', '14:00:00', 'Aula 201', 'Catedra', 'Programado'),
        ('Integracion', 'Fiesta de bienvenida', '2026-09-25', '18:00:00', 'Patio Central', 'Fiesta', 'Programado'),
        ('Bases Datos', 'Seminario de MySQL', '2026-09-30', '10:00:00', 'Sala 3', 'Seminario', 'Finalizado')`,
    );
  }
}

module.exports = {
  initializeDatabase,
};
