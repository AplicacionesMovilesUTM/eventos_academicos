const eventoService = require('../services/eventoService');

async function listar(req, res, next) {
  try {
    const eventos = await eventoService.listarEventos();

    res.status(200).json({
      message: 'Eventos obtenidos correctamente',
      total: eventos.length,
      data: eventos,
    });
  } catch (error) {
    next(error);
  }
}

async function obtenerPorId(req, res, next) {
  try {
    const evento = await eventoService.obtenerEventoPorId(req.params.id);

    res.status(200).json({
      message: 'Evento encontrado correctamente',
      data: evento,
    });
  } catch (error) {
    next(error);
  }
}

async function crear(req, res, next) {
  try {
    const evento = await eventoService.crearEvento(req.body);

    res.status(201).json({
      message: 'Evento creado correctamente',
      data: evento,
    });
  } catch (error) {
    next(error);
  }
}

async function actualizar(req, res, next) {
  try {
    const evento = await eventoService.actualizarEvento(
      req.params.id,
      req.body,
    );

    res.status(200).json({
      message: 'Evento actualizado correctamente',
      data: evento,
    });
  } catch (error) {
    next(error);
  }
}

async function eliminar(req, res, next) {
  try {
    const evento = await eventoService.eliminarEvento(req.params.id);

    res.status(200).json({
      message: 'Evento eliminado correctamente',
      data: evento,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listar,
  obtenerPorId,
  crear,
  actualizar,
  eliminar,
};
