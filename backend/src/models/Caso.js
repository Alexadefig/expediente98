const mongoose = require('mongoose');

const casoSchema = new mongoose.Schema(
  {
    codigo: {
      type: String,
      required: [true, 'El código es obligatorio'],
      unique: true,
      trim: true,
      uppercase: true,
      match: [/^EXP-\d{4}$/, 'El código debe tener el formato EXP-0000'],
    },
    titulo: {
      type: String,
      required: [true, 'El título es obligatorio'],
      trim: true,
      maxlength: [100, 'El título no puede superar 100 caracteres'],
    },
    descripcion: { type: String, required: [true, 'La descripción es obligatoria'], trim: true },
    ubicacion: { type: String, trim: true },
    fechaApertura: { type: Date, default: Date.now },
    prioridad: {
      type: String,
      enum: { values: ['baja', 'media', 'alta'], message: 'Prioridad no válida: {VALUE}' },
      default: 'media',
    },
    estado: {
      type: String,
      enum: { values: ['abierto', 'en_investigacion', 'cerrado'], message: 'Estado no válido: {VALUE}' },
      default: 'abierto',
    },
  },
  { versionKey: false, timestamps: true }
);

module.exports = mongoose.model('Caso', casoSchema, 'casos');
