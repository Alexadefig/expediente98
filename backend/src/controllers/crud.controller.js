const AppError = require('../utils/AppError');

// Crea las cinco funciones del CRUD para cualquier modelo.
// Las tres entidades funcionan igual, así que la lógica se escribe una sola vez.
// opciones:
//   nombre:          texto para los mensajes ("Caso", "Agente"...)
//   campos:          campos que el cliente puede enviar
//   filtros:         campos de la query (?estado=...) que se pueden usar para filtrar
//   orden:           orden del listado
//   populate:        relaciones que se rellenan con el documento completo
//   validar:         comprobación extra antes de crear o actualizar
//   antesDeBorrar:   comprobación extra antes de eliminar
const crearCrud = (Modelo, opciones) => {
  const { nombre, campos, filtros = [], orden = { createdAt: -1 }, populate = '', validar, antesDeBorrar } =
    opciones;

  // Solo se guardan los campos permitidos, así no se puede colar _id u otros datos
  const limpiar = (body = {}) =>
    Object.fromEntries(Object.entries(body).filter(([campo]) => campos.includes(campo)));

  const buscar = async (id) => {
    const doc = await Modelo.findById(id).populate(populate);
    if (!doc) throw new AppError(`${nombre} no encontrado`, 404);
    return doc;
  };

  const listar = async (req, res) => {
    const filtro = {};
    filtros.forEach((campo) => {
      if (req.query[campo]) filtro[campo] = req.query[campo];
    });
    const docs = await Modelo.find(filtro).sort(orden).populate(populate);
    res.json({ ok: true, total: docs.length, data: docs });
  };

  const obtener = async (req, res) => {
    res.json({ ok: true, data: await buscar(req.params.id) });
  };

  const crear = async (req, res) => {
    const datos = limpiar(req.body);
    if (validar) await validar(datos);
    const doc = await Modelo.create(datos);
    // doc.populate('') lanza StrictPopulateError en Mongoose 8: solo se llama si hay relaciones
    if (populate) await doc.populate(populate);
    res.status(201).json({ ok: true, mensaje: `${nombre} creado`, data: doc });
  };

  const actualizar = async (req, res) => {
    const datos = limpiar(req.body);
    if (Object.keys(datos).length === 0) throw new AppError('No hay datos para actualizar', 400);
    if (validar) await validar(datos);

    const doc = await Modelo.findByIdAndUpdate(req.params.id, datos, {
      new: true,
      runValidators: true,
    }).populate(populate);
    if (!doc) throw new AppError(`${nombre} no encontrado`, 404);
    res.json({ ok: true, mensaje: `${nombre} actualizado`, data: doc });
  };

  const eliminar = async (req, res) => {
    const doc = await buscar(req.params.id);
    if (antesDeBorrar) await antesDeBorrar(doc);
    await doc.deleteOne();
    res.json({ ok: true, mensaje: `${nombre} eliminado` });
  };

  return { listar, obtener, crear, actualizar, eliminar };
};

module.exports = crearCrud;
