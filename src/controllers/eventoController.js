const eventoService = require('../services/eventoService');

async function listar(req, res, next) {
  try {
    const eventos = await eventoService.listarEventos();

    res.json({
      total: eventos.length,
      data: eventos,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listar,
};
