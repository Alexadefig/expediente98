// Carga datos de ejemplo del universo de Expediente Abierto.
// Uso: npm run seed  (¡borra los datos anteriores de las tres colecciones!)
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const Caso = require('../src/models/Caso');
const Agente = require('../src/models/Agente');
const Prueba = require('../src/models/Prueba');

const seed = async () => {
  await connectDB();
  await Promise.all([Prueba.deleteMany(), Caso.deleteMany(), Agente.deleteMany()]);

  const [niebla, telegrama, campanadas] = await Caso.create([
    {
      codigo: 'EXP-0087',
      titulo: 'El Caso Niebla',
      descripcion: 'Un coleccionista aparece muerto en su biblioteca cerrada por dentro.',
      ubicacion: 'Mansión Aldaz',
      fechaApertura: '2026-10-03',
      prioridad: 'media',
      estado: 'en_investigacion',
    },
    {
      codigo: 'EXP-0091',
      titulo: 'El Último Telegrama',
      descripcion: 'Un telegrafista desaparece dejando un mensaje a medio transmitir.',
      ubicacion: 'Estación de Valdemora',
      fechaApertura: '2026-11-14',
      prioridad: 'alta',
      estado: 'abierto',
    },
    {
      codigo: 'EXP-0095',
      titulo: 'Las Doce Campanadas',
      descripcion: 'El reloj del ayuntamiento se detiene a medianoche junto al cuerpo del relojero.',
      ubicacion: 'Torre del Ayuntamiento',
      fechaApertura: '2026-08-21',
      prioridad: 'baja',
      estado: 'cerrado',
    },
  ]);

  const [lara, herrera, mora] = await Agente.create([
    { placa: 'AG-0012', nombre: 'Lara Ruiz', rango: 'inspector', especialidad: 'interrogatorios', email: 'lara.ruiz@comisaria98.es', fechaIngreso: '2015-09-01' },
    { placa: 'AG-0027', nombre: 'Tomás Herrera', rango: 'subinspector', especialidad: 'forense', email: 'tomas.herrera@comisaria98.es', fechaIngreso: '2019-03-15' },
    { placa: 'AG-0041', nombre: 'Elena Mora', rango: 'agente', especialidad: 'archivo', fechaIngreso: '2023-01-10' },
    { placa: 'AG-0003', nombre: 'Julián Castro', rango: 'comisario', especialidad: 'campo', fechaIngreso: '1998-06-01', activo: false },
  ]);

  await Prueba.create([
    { etiqueta: 'PR-0001', objeto: 'Llave antigua', descripcion: 'Llave de latón hallada bajo la alfombra.', tipo: 'objeto', ubicacion: 'A-01', caso: niebla._id, agente: lara._id },
    { etiqueta: 'PR-0002', objeto: 'Billete de taxi', descripcion: 'Billete fechado la noche del crimen.', tipo: 'documento', ubicacion: 'A-02', caso: niebla._id, agente: mora._id },
    { etiqueta: 'PR-0003', objeto: 'Fibra en el pestillo', tipo: 'muestra', ubicacion: 'LAB-1', estado: 'laboratorio', caso: niebla._id, agente: herrera._id },
    { etiqueta: 'PR-0004', objeto: 'Telegrama incompleto', descripcion: 'Mensaje cortado tras la palabra "ALTO".', tipo: 'documento', ubicacion: 'B-04', caso: telegrama._id, agente: lara._id },
    { etiqueta: 'PR-0005', objeto: 'Fotografía del andén', tipo: 'fotografia', ubicacion: 'B-05', caso: telegrama._id, agente: mora._id },
    { etiqueta: 'PR-0006', objeto: 'Engranaje del reloj', tipo: 'objeto', ubicacion: 'C-02', estado: 'devuelta', caso: campanadas._id, agente: herrera._id },
  ]);

  console.log('Datos de ejemplo cargados: 3 casos, 4 agentes y 6 pruebas');
  await mongoose.disconnect();
};

seed().catch(async (err) => {
  console.error('Error al cargar los datos:', err.message);
  await mongoose.disconnect();
  process.exit(1);
});
