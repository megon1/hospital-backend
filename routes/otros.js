// ─────────────────────────────────────────────────────────────────────────────
// RUTAS STUB — Estructura lista para implementar el controlador completo
// Patrón idéntico al de pacientes.js y medicos.js
// ─────────────────────────────────────────────────────────────────────────────
const express = require('express');

// ── Departamentos ─────────────────────────────────────────────────────────────
const departamentosRouter = express.Router();
const { Departamento, Medico } = require('../models');

departamentosRouter.get('/', async (req, res) => {
  const data = await Departamento.findAll({ include: [{ model: Medico, as: 'jefeDepartamento' }] });
  res.json({ ok: true, data });
});
departamentosRouter.get('/:id', async (req, res) => {
  const item = await Departamento.findByPk(req.params.id, { include: [{ model: Medico, as: 'medicos' }] });
  if (!item) return res.status(404).json({ ok: false, mensaje: 'Departamento no encontrado' });
  res.json({ ok: true, data: item });
});
departamentosRouter.post('/', async (req, res) => {
  const item = await Departamento.create(req.body);
  res.status(201).json({ ok: true, data: item });
});
departamentosRouter.put('/:id', async (req, res) => {
  const item = await Departamento.findByPk(req.params.id);
  if (!item) return res.status(404).json({ ok: false, mensaje: 'No encontrado' });
  await item.update(req.body);
  res.json({ ok: true, data: item });
});
departamentosRouter.delete('/:id', async (req, res) => {
  const item = await Departamento.findByPk(req.params.id);
  if (!item) return res.status(404).json({ ok: false, mensaje: 'No encontrado' });
  await item.destroy();
  res.json({ ok: true, mensaje: 'Eliminado' });
});

// ── Citas Médicas ──────────────────────────────────────────────────────────────
const citasRouter = express.Router();
const { CitaMedica, Paciente } = require('../models');

citasRouter.get('/', async (req, res) => {
  const data = await CitaMedica.findAll({
    include: ['paciente', 'medico', 'departamento'],
    order: [['fecha', 'DESC'], ['hora', 'DESC']],
  });
  res.json({ ok: true, total: data.length, data });
});
citasRouter.get('/:id', async (req, res) => {
  const item = await CitaMedica.findByPk(req.params.id, { include: ['paciente', 'medico', 'departamento'] });
  if (!item) return res.status(404).json({ ok: false, mensaje: 'Cita no encontrada' });
  res.json({ ok: true, data: item });
});
citasRouter.post('/', async (req, res) => {
  const { pacienteId, medicoId, departamentoId, fecha, hora, motivoConsulta } = req.body;
  if (!pacienteId || !medicoId || !departamentoId || !fecha || !hora || !motivoConsulta) {
    return res.status(400).json({ ok: false, mensaje: 'Faltan campos obligatorios' });
  }
  const item = await CitaMedica.create(req.body);
  res.status(201).json({ ok: true, data: item });
});
citasRouter.put('/:id', async (req, res) => {
  const item = await CitaMedica.findByPk(req.params.id);
  if (!item) return res.status(404).json({ ok: false, mensaje: 'No encontrada' });
  await item.update(req.body);
  res.json({ ok: true, data: item });
});
citasRouter.delete('/:id', async (req, res) => {
  const item = await CitaMedica.findByPk(req.params.id);
  if (!item) return res.status(404).json({ ok: false, mensaje: 'No encontrada' });
  await item.destroy();
  res.json({ ok: true, mensaje: 'Cita eliminada' });
});

// ── Salas ─────────────────────────────────────────────────────────────────────
const salasRouter = express.Router();
const { Sala, Cama } = require('../models');

salasRouter.get('/', async (req, res) => {
  const data = await Sala.findAll({ include: [{ model: Cama, as: 'camas' }] });
  res.json({ ok: true, data });
});
salasRouter.get('/:id', async (req, res) => {
  const item = await Sala.findByPk(req.params.id, { include: [{ model: Cama, as: 'camas' }] });
  if (!item) return res.status(404).json({ ok: false, mensaje: 'Sala no encontrada' });
  res.json({ ok: true, data: item });
});
salasRouter.post('/', async (req, res) => {
  const item = await Sala.create(req.body);
  res.status(201).json({ ok: true, data: item });
});
salasRouter.put('/:id', async (req, res) => {
  const item = await Sala.findByPk(req.params.id);
  if (!item) return res.status(404).json({ ok: false, mensaje: 'No encontrada' });
  await item.update(req.body);
  res.json({ ok: true, data: item });
});
salasRouter.delete('/:id', async (req, res) => {
  const item = await Sala.findByPk(req.params.id);
  if (!item) return res.status(404).json({ ok: false, mensaje: 'No encontrada' });
  await item.destroy();
  res.json({ ok: true, mensaje: 'Eliminada' });
});

// ── Camas ──────────────────────────────────────────────────────────────────────
const camasRouter = express.Router();

camasRouter.get('/', async (req, res) => {
  const data = await Cama.findAll({ include: ['sala', 'paciente'] });
  res.json({ ok: true, data });
});
camasRouter.get('/:id', async (req, res) => {
  const item = await Cama.findByPk(req.params.id, { include: ['sala', 'paciente'] });
  if (!item) return res.status(404).json({ ok: false, mensaje: 'Cama no encontrada' });
  res.json({ ok: true, data: item });
});
camasRouter.post('/', async (req, res) => {
  const item = await Cama.create(req.body);
  res.status(201).json({ ok: true, data: item });
});
camasRouter.put('/:id', async (req, res) => {
  const item = await Cama.findByPk(req.params.id);
  if (!item) return res.status(404).json({ ok: false, mensaje: 'No encontrada' });
  await item.update(req.body);
  res.json({ ok: true, data: item });
});
camasRouter.delete('/:id', async (req, res) => {
  const item = await Cama.findByPk(req.params.id);
  if (!item) return res.status(404).json({ ok: false, mensaje: 'No encontrada' });
  await item.destroy();
  res.json({ ok: true, mensaje: 'Eliminada' });
});

// ── Tratamientos ───────────────────────────────────────────────────────────────
const tratamientosRouter = express.Router();
const { Tratamiento, HistorialMedico } = require('../models');

tratamientosRouter.get('/', async (req, res) => {
  const data = await Tratamiento.findAll({ include: ['historialMedico', 'medicoIndicador'] });
  res.json({ ok: true, data });
});
tratamientosRouter.get('/:id', async (req, res) => {
  const item = await Tratamiento.findByPk(req.params.id, { include: ['historialMedico', 'medicoIndicador'] });
  if (!item) return res.status(404).json({ ok: false, mensaje: 'Tratamiento no encontrado' });
  res.json({ ok: true, data: item });
});
tratamientosRouter.post('/', async (req, res) => {
  const { historialMedicoId, medicoId, descripcion, fechaInicio } = req.body;
  if (!historialMedicoId || !medicoId || !descripcion || !fechaInicio) {
    return res.status(400).json({ ok: false, mensaje: 'Faltan campos obligatorios' });
  }
  const item = await Tratamiento.create(req.body);
  res.status(201).json({ ok: true, data: item });
});
tratamientosRouter.put('/:id', async (req, res) => {
  const item = await Tratamiento.findByPk(req.params.id);
  if (!item) return res.status(404).json({ ok: false, mensaje: 'No encontrado' });
  await item.update(req.body);
  res.json({ ok: true, data: item });
});
tratamientosRouter.delete('/:id', async (req, res) => {
  const item = await Tratamiento.findByPk(req.params.id);
  if (!item) return res.status(404).json({ ok: false, mensaje: 'No encontrado' });
  await item.destroy();
  res.json({ ok: true, mensaje: 'Eliminado' });
});

// ── Enfermeros ────────────────────────────────────────────────────────────────
const enfermerosRouter = express.Router();
const { Enfermero, TurnoEnfermeria } = require('../models');

enfermerosRouter.get('/', async (req, res) => {
  const data = await Enfermero.findAll({ include: [{ model: TurnoEnfermeria, as: 'turnos' }] });
  res.json({ ok: true, data });
});
enfermerosRouter.get('/:id', async (req, res) => {
  const item = await Enfermero.findByPk(req.params.id, { include: [{ model: TurnoEnfermeria, as: 'turnos' }] });
  if (!item) return res.status(404).json({ ok: false, mensaje: 'Enfermero no encontrado' });
  res.json({ ok: true, data: item });
});
enfermerosRouter.post('/', async (req, res) => {
  const { legajo, nombre, apellido } = req.body;
  if (!legajo || !nombre || !apellido) {
    return res.status(400).json({ ok: false, mensaje: 'Faltan campos obligatorios' });
  }
  const item = await Enfermero.create(req.body);
  res.status(201).json({ ok: true, data: item });
});
enfermerosRouter.put('/:id', async (req, res) => {
  const item = await Enfermero.findByPk(req.params.id);
  if (!item) return res.status(404).json({ ok: false, mensaje: 'No encontrado' });
  await item.update(req.body);
  res.json({ ok: true, data: item });
});
enfermerosRouter.delete('/:id', async (req, res) => {
  const item = await Enfermero.findByPk(req.params.id);
  if (!item) return res.status(404).json({ ok: false, mensaje: 'No encontrado' });
  await item.destroy();
  res.json({ ok: true, mensaje: 'Eliminado' });
});

module.exports = {
  departamentosRouter,
  citasRouter,
  salasRouter,
  camasRouter,
  tratamientosRouter,
  enfermerosRouter,
};
