const router = require('express').Router();

const eventoController = require('../controllers/eventoController');

router.get('/', eventoController.listar);

module.exports = router;
