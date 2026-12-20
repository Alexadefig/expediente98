const Agente = require('../models/Agente');
const Prueba = require('../models/Prueba');
const AppError = require('../utils/AppError');
const crearCrud = require('./crud.controller');

module.exports = crearCrud(Agente, {
  nombre: 'Agente',
  campos: ['placa', 'nombre', 'rango', 'especialidad', 'email', 'fechaIngreso', 'activo'],
  filtros: ['rango', 'especialidad', 'activo'],
  orden: { placa: 1 },
  // No se borra un agente que todavía es responsable de pruebas
  antesDeBorrar: async (agente) => {
    const total = await Prueba.countDocuments({ agente: agente._id });
    if (total > 0) {
      throw new AppError(`No se puede eliminar a ${agente.nombre}: es responsable de ${total} ${total === 1 ? 'prueba' : 'pruebas'}`, 409);
    }
  },
});
