const eventoModel = require('../models/eventoModel');

async function listarEventos() {
  return eventoModel.findAll();
}

module.exports = {
  listarEventos,
};
