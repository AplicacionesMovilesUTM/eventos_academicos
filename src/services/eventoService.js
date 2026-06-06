const eventoModel = require('../models/eventoModel');

const EVENT_TYPES = ['Fiesta', 'Seminario', 'Catedra', 'Olimpiadas'];
const EVENT_STATUS = ['Programado', 'Finalizado'];

function createHttpError(status, message, details) {
  const error = new Error(message);
  error.status = status;

  if (details) {
    error.details = details;
  }

  return error;
}

function normalizeString(value) {
  return typeof value === 'string' ? value.trim() : value;
}

function validateDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function validateTime(value) {
  return (
    typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/.test(value)
  );
}

function validateIntegerId(id) {
  const parsedId = Number(id);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    throw createHttpError(400, 'El id debe ser un número entero positivo');
  }

  return parsedId;
}

function validateEventPayload(payload) {
  const data = {
    nombre: normalizeString(payload.nombre),
    descripcion: normalizeString(payload.descripcion),
    fecha: normalizeString(payload.fecha),
    hora: normalizeString(payload.hora),
    lugar: normalizeString(payload.lugar),
    tipo: normalizeString(payload.tipo),
    estado: normalizeString(payload.estado),
  };

  const errors = [];

  if (
    typeof data.nombre !== 'string' ||
    data.nombre.length < 3 ||
    data.nombre.length > 20
  ) {
    errors.push('nombre debe ser texto y tener entre 3 y 20 caracteres');
  }

  if (
    typeof data.descripcion !== 'string' ||
    data.descripcion.length < 5 ||
    data.descripcion.length > 50
  ) {
    errors.push('descripcion debe ser texto y tener entre 5 y 50 caracteres');
  }

  if (!validateDate(data.fecha)) {
    errors.push('fecha debe tener el formato YYYY-MM-DD');
  }

  if (!validateTime(data.hora)) {
    errors.push('hora debe tener el formato HH:MM:SS');
  }

  if (
    typeof data.lugar !== 'string' ||
    data.lugar.length < 3 ||
    data.lugar.length > 25
  ) {
    errors.push('lugar debe ser texto y tener entre 3 y 25 caracteres');
  }

  if (!EVENT_TYPES.includes(data.tipo)) {
    errors.push(`tipo debe ser uno de: ${EVENT_TYPES.join(', ')}`);
  }

  if (!EVENT_STATUS.includes(data.estado)) {
    errors.push(`estado debe ser uno de: ${EVENT_STATUS.join(', ')}`);
  }

  if (errors.length > 0) {
    throw createHttpError(400, 'Validación fallida', errors);
  }

  return data;
}

async function listarEventos() {
  return eventoModel.findAll();
}

async function obtenerEventoPorId(id) {
  const eventoId = validateIntegerId(id);
  const evento = await eventoModel.findById(eventoId);

  if (!evento) {
    throw createHttpError(404, 'Evento no encontrado');
  }

  return evento;
}

async function crearEvento(payload) {
  const data = validateEventPayload(payload);
  const insertedId = await eventoModel.create(data);

  return obtenerEventoPorId(insertedId);
}

async function actualizarEvento(id, payload) {
  const eventoId = validateIntegerId(id);
  const existente = await eventoModel.findById(eventoId);

  if (!existente) {
    throw createHttpError(404, 'Evento no encontrado');
  }

  const data = validateEventPayload(payload);
  const updatedRows = await eventoModel.update(eventoId, data);

  if (updatedRows === 0) {
    throw createHttpError(500, 'No fue posible actualizar el evento');
  }

  return obtenerEventoPorId(eventoId);
}

async function eliminarEvento(id) {
  const eventoId = validateIntegerId(id);
  const existente = await eventoModel.findById(eventoId);

  if (!existente) {
    throw createHttpError(404, 'Evento no encontrado');
  }

  const deletedRows = await eventoModel.remove(eventoId);

  if (deletedRows === 0) {
    throw createHttpError(500, 'No fue posible eliminar el evento');
  }

  return existente;
}

module.exports = {
  listarEventos,
  obtenerEventoPorId,
  crearEvento,
  actualizarEvento,
  eliminarEvento,
};
