const { Router } = require('express');
const validateObjectId = require('../middlewares/validateObjectId');

// Las tres entidades tienen las mismas cinco rutas
const crearRutas = (controlador) => {
  const router = Router();
  router.get('/', controlador.listar);
  router.post('/', controlador.crear);
  router.get('/:id', validateObjectId, controlador.obtener);
  router.put('/:id', validateObjectId, controlador.actualizar);
  router.delete('/:id', validateObjectId, controlador.eliminar);
  return router;
};

module.exports = crearRutas;
