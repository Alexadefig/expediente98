const { isValidObjectId } = require('mongoose');
const Prueba = require('../models/Prueba');
const Caso = require('../models/Caso');
const Agente = require('../models/Agente');
const AppError = require('../utils/AppError');
const crearCrud = require('./crud.controller');

// Comprueba que el caso y el agente indicados existen de verdad
const comprobarReferencia = async (Modelo, id, nombre) => {
  if (id === undefined) return;
  if (!isValidObjectId(id) || !(await Modelo.exists({ _id: id }))) {
    throw new AppError(`El ${nombre} indicado no existe`, 400);
  }
};

module.exports = crearCrud(Prueba, {
  nombre: 'Prueba',
  campos: ['etiqueta', 'objeto', 'descripcion', 'tipo', 'ubicacion', 'fechaEntrada', 'estado', 'caso', 'agente'],
  filtros: ['estado', 'tipo', 'caso', 'agente'],
  orden: { etiqueta: 1 },
  // En las respuestas, caso y agente llegan con sus datos y no solo con el id
  populate: [
    { path: 'caso', select: 'codigo titulo' },
    { path: 'agente', select: 'placa nombre' },
  ],
  validar: async (datos) => {
    await comprobarReferencia(Caso, datos.caso, 'caso');
    await comprobarReferencia(Agente, datos.agente, 'agente');
  },
});
