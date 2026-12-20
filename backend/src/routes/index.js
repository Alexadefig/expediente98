const { Router } = require('express');
const crearRutas = require('./crud.routes');
const casoController = require('../controllers/caso.controller');
const agenteController = require('../controllers/agente.controller');
const pruebaController = require('../controllers/prueba.controller');

const router = Router();

router.get('/health', (req, res) => res.json({ ok: true, mensaje: 'API funcionando' }));
router.use('/casos', crearRutas(casoController));
router.use('/agentes', crearRutas(agenteController));
router.use('/pruebas', crearRutas(pruebaController));

module.exports = router;
