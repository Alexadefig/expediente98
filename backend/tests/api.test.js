// Pruebas de la API con una MongoDB temporal en memoria (mongodb-memory-server).
// No usan Atlas ni el .env: cada ejecución empieza con la base de datos vacía.
// Uso: npm test
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongo;
let servidor;
let base;

// Hace una petición a la API y devuelve el estado y el cuerpo JSON
const api = async (metodo, ruta, cuerpo) => {
  const respuesta = await fetch(`${base}${ruta}`, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: cuerpo === undefined ? undefined : typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo),
  });
  return { status: respuesta.status, body: await respuesta.json() };
};

before(async () => {
  mongo = await MongoMemoryServer.create();
  process.env.MONGODB_URI = mongo.getUri();
  process.env.DB_NAME = 'comisaria98_test';

  // La app se carga después de fijar MONGODB_URI, que es lo que lee connectDB
  const app = require('../src/app');
  const connectDB = require('../src/config/db');
  await connectDB();
  // Los índices unique se crean en segundo plano: se espera a que existan para probar el 409
  await Promise.all(Object.values(mongoose.models).map((modelo) => modelo.init()));

  servidor = app.listen(0);
  base = `http://127.0.0.1:${servidor.address().port}`;
});

after(async () => {
  servidor?.close();
  await mongoose.disconnect();
  await mongo?.stop();
});

// Ids que se comparten entre pruebas (se ejecutan en orden)
const ids = {};

test('GET /api/health responde que la API funciona', async () => {
  const { status, body } = await api('GET', '/api/health');
  assert.equal(status, 200);
  assert.equal(body.ok, true);
});

test('POST /api/casos crea un caso y pasa el código a mayúsculas', async () => {
  const { status, body } = await api('POST', '/api/casos', {
    codigo: 'exp-0100',
    titulo: 'La Sombra del Faro',
    descripcion: 'El farero de Punta Gris desaparece durante la tormenta.',
    prioridad: 'alta',
  });
  assert.equal(status, 201);
  assert.equal(body.data.codigo, 'EXP-0100');
  assert.equal(body.data.estado, 'abierto');
  ids.caso = body.data._id;
});

test('POST /api/casos ignora los campos que no están permitidos', async () => {
  const idInventado = new mongoose.Types.ObjectId().toString();
  const { status, body } = await api('POST', '/api/casos', {
    _id: idInventado,
    codigo: 'EXP-0101',
    titulo: 'Caso de prueba',
    descripcion: 'Descripción',
    inventado: 'no debería guardarse',
  });
  assert.equal(status, 201);
  assert.notEqual(body.data._id, idInventado);
  assert.equal(body.data.inventado, undefined);
  ids.casoSinPruebas = body.data._id;
});

test('POST /api/casos con datos no válidos responde 400 con detalles', async () => {
  const { status, body } = await api('POST', '/api/casos', { codigo: '123', prioridad: 'urgente' });
  assert.equal(status, 400);
  assert.equal(body.ok, false);
  assert.ok(body.detalles.some((d) => d.includes('EXP-0000')));
  assert.ok(body.detalles.some((d) => d.includes('título')));
  assert.ok(body.detalles.some((d) => d.includes('urgente')));
});

test('POST /api/casos con un código repetido responde 409', async () => {
  const { status, body } = await api('POST', '/api/casos', {
    codigo: 'EXP-0100',
    titulo: 'Repetido',
    descripcion: 'Repetido',
  });
  assert.equal(status, 409);
  assert.match(body.mensaje, /EXP-0100/);
});

test('POST con un JSON mal formado responde 400', async () => {
  const { status, body } = await api('POST', '/api/casos', '{ "codigo": ');
  assert.equal(status, 400);
  assert.equal(body.mensaje, 'JSON no válido');
});

test('GET /api/casos/:id devuelve el caso, 400 si el id no es válido y 404 si no existe', async () => {
  const encontrado = await api('GET', `/api/casos/${ids.caso}`);
  assert.equal(encontrado.status, 200);
  assert.equal(encontrado.body.data.codigo, 'EXP-0100');

  const idMal = await api('GET', '/api/casos/abc');
  assert.equal(idMal.status, 400);

  const inexistente = await api('GET', `/api/casos/${new mongoose.Types.ObjectId()}`);
  assert.equal(inexistente.status, 404);
});

test('PUT /api/casos/:id actualiza y valida los datos', async () => {
  const ok = await api('PUT', `/api/casos/${ids.caso}`, { estado: 'en_investigacion' });
  assert.equal(ok.status, 200);
  assert.equal(ok.body.data.estado, 'en_investigacion');

  const vacio = await api('PUT', `/api/casos/${ids.caso}`, {});
  assert.equal(vacio.status, 400);

  const largo = await api('PUT', `/api/casos/${ids.caso}`, { titulo: 'x'.repeat(101) });
  assert.equal(largo.status, 400);

  const obligatorio = await api('PUT', `/api/casos/${ids.caso}`, { descripcion: '' });
  assert.equal(obligatorio.status, 400);
});

test('POST /api/agentes crea un agente', async () => {
  const { status, body } = await api('POST', '/api/agentes', {
    placa: 'AG-0100',
    nombre: 'Marta Solís',
    email: 'Marta.Solis@Comisaria98.es',
  });
  assert.equal(status, 201);
  assert.equal(body.data.email, 'marta.solis@comisaria98.es');
  assert.equal(body.data.activo, true);
  ids.agente = body.data._id;
});

test('POST /api/pruebas rechaza un caso o un agente que no existen', async () => {
  const { status, body } = await api('POST', '/api/pruebas', {
    etiqueta: 'PR-0100',
    objeto: 'Linterna',
    caso: new mongoose.Types.ObjectId().toString(),
    agente: ids.agente,
  });
  assert.equal(status, 400);
  assert.equal(body.mensaje, 'El caso indicado no existe');
});

test('POST /api/pruebas crea una prueba con el caso y el agente rellenos', async () => {
  const { status, body } = await api('POST', '/api/pruebas', {
    etiqueta: 'PR-0100',
    objeto: 'Linterna',
    caso: ids.caso,
    agente: ids.agente,
  });
  assert.equal(status, 201);
  assert.equal(body.data.caso.codigo, 'EXP-0100');
  assert.equal(body.data.agente.nombre, 'Marta Solís');
  ids.prueba = body.data._id;
});

test('GET /api/pruebas filtra por caso', async () => {
  const conPruebas = await api('GET', `/api/pruebas?caso=${ids.caso}`);
  assert.equal(conPruebas.body.total, 1);

  const sinPruebas = await api('GET', `/api/pruebas?caso=${ids.casoSinPruebas}`);
  assert.equal(sinPruebas.body.total, 0);
});

test('DELETE de un caso o un agente con pruebas responde 409', async () => {
  const caso = await api('DELETE', `/api/casos/${ids.caso}`);
  assert.equal(caso.status, 409);
  assert.match(caso.body.mensaje, /tiene 1 prueba en el almacén/);

  const agente = await api('DELETE', `/api/agentes/${ids.agente}`);
  assert.equal(agente.status, 409);
  assert.match(agente.body.mensaje, /responsable de 1 prueba$/);
});

test('DELETE borra la prueba y después ya se puede borrar el caso y el agente', async () => {
  assert.equal((await api('DELETE', `/api/pruebas/${ids.prueba}`)).status, 200);
  assert.equal((await api('DELETE', `/api/casos/${ids.caso}`)).status, 200);
  assert.equal((await api('DELETE', `/api/agentes/${ids.agente}`)).status, 200);
  assert.equal((await api('GET', `/api/casos/${ids.caso}`)).status, 404);
});

test('Una ruta que no existe responde 404', async () => {
  const { status, body } = await api('GET', '/api/sospechosos');
  assert.equal(status, 404);
  assert.equal(body.ok, false);
});
