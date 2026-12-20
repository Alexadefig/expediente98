const mongoose = require('mongoose');

const agenteSchema = new mongoose.Schema(
  {
    placa: {
      type: String,
      required: [true, 'La placa es obligatoria'],
      unique: true,
      trim: true,
      uppercase: true,
      match: [/^AG-\d{4}$/, 'La placa debe tener el formato AG-0000'],
    },
    nombre: { type: String, required: [true, 'El nombre es obligatorio'], trim: true },
    rango: {
      type: String,
      enum: { values: ['agente', 'subinspector', 'inspector', 'comisario'], message: 'Rango no válido: {VALUE}' },
      default: 'agente',
    },
    especialidad: {
      type: String,
      enum: {
        values: ['campo', 'forense', 'interrogatorios', 'archivo', 'informatica'],
        message: 'Especialidad no válida: {VALUE}',
      },
      default: 'campo',
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Email no válido'],
    },
    fechaIngreso: Date,
    activo: { type: Boolean, default: true },
  },
  { versionKey: false, timestamps: true }
);

module.exports = mongoose.model('Agente', agenteSchema, 'agentes');
