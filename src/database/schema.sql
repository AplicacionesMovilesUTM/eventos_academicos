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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO eventos (id, nombre, descripcion, fecha, hora, lugar, tipo, estado) VALUES
(1, 'IA 2026', 'Conferencia sobre IA', '2026-09-10', '09:00:00', 'Auditorio A', 'Seminario', 'Programado'),
(2, 'Hackathon', 'Competencia de programacion', '2026-09-15', '08:00:00', 'Laboratorio 1', 'Olimpiadas', 'Programado'),
(3, 'Redes', 'Fundamentos de redes', '2026-09-20', '14:00:00', 'Aula 201', 'Catedra', 'Programado'),
(4, 'Integracion', 'Fiesta de bienvenida', '2026-09-25', '18:00:00', 'Patio Central', 'Fiesta', 'Programado'),
(5, 'Bases Datos', 'Seminario de MySQL', '2026-09-30', '10:00:00', 'Sala 3', 'Seminario', 'Finalizado')
ON DUPLICATE KEY UPDATE
  nombre = VALUES(nombre),
  descripcion = VALUES(descripcion),
  fecha = VALUES(fecha),
  hora = VALUES(hora),
  lugar = VALUES(lugar),
  tipo = VALUES(tipo),
  estado = VALUES(estado);