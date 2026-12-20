const mongoose = require('mongoose');

const { Schema } = mongoose;

const pruebaSchema = new Schema(
  {
    etiqueta: {
      type: String,
      required: [true, 'La etiqueta es obligatoria'],
      unique: true,
      trim: true,
      uppercase: true,
      match: [/^PR-\d{4}$/, 'La etiqueta debe tener el formato PR-0000'],
    },
    objeto: { type: String, required: [true, 'El objeto es obligatorio'], trim: true },
    descripcion: { type: String, trim: true },
    tipo: {
      type: String,
      enum: {
        values: ['documento', 'objeto', 'fotografia', 'grabacion', 'muestra'],
        message: 'Tipo no válido: {VALUE}',
      },
      default: 'objeto',
    },
    ubicacion: { type: String, trim: true },
    fechaEntrada: { type: Date, default: Date.now },
    estado: {
      type: String,
      enum: { values: ['custodia', 'laboratorio', 'devuelta'], message: 'Estado no válido: {VALUE}' },
      default: 'custodia',
    },
    // Relaciones: cada prueba pertenece a un caso y tiene un agente responsable
    caso: { type: Schema.Types.ObjectId, ref: 'Caso', required: [true, 'El caso es obligatorio'] },
    agente: { type: Schema.Types.ObjectId, ref: 'Agente', required: [true, 'El agente es obligatorio'] },
  },
  { versionKey: false, timestamps: true }
);

module.exports = mongoose.model('Prueba', pruebaSchema, 'pruebas');
