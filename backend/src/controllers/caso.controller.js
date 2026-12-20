const Caso = require('../models/Caso');
const Prueba = require('../models/Prueba');
const AppError = require('../utils/AppError');
const crearCrud = require('./crud.controller');

module.exports = crearCrud(Caso, {
  nombre: 'Caso',
  campos: ['codigo', 'titulo', 'descripcion', 'ubicacion', 'fechaApertura', 'prioridad', 'estado'],
  filtros: ['estado', 'prioridad'],
  orden: { codigo: 1 },
  // No se borra un caso que todavía tiene pruebas en el almacén
  antesDeBorrar: async (caso) => {
    const total = await Prueba.countDocuments({ caso: caso._id });
    if (total > 0) {
      throw new AppError(`No se puede eliminar ${caso.codigo}: tiene ${total} ${total === 1 ? 'prueba' : 'pruebas'} en el almacén`, 409);
    }
  },
});
