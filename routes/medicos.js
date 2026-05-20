const express = require('express');
const router = express.Router();
const { Medico, Departamento } = require('../models');

// ─── GET ALL ──────────────────────────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const medicos = await Medico.findAll({ include: [{ model: Departamento, as: 'departamentoPrincipal' }] });
    res.json({ ok: true, total: medicos.length, data: medicos });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: 'Error al obtener médicos', error: error.message });
  }
});

// ─── GET ONE ──────────────────────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const medico = await Medico.findByPk(req.params.id, {
      include: [{ model: Departamento, as: 'departamentoPrincipal' }],
    });
    if (!medico) return res.status(404).json({ ok: false, mensaje: 'Médico no encontrado' });
    res.json({ ok: true, data: medico });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: 'Error', error: error.message });
  }
});

// ─── CREATE ───────────────────────────────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { matricula, nombre, apellido, especialidad, telefono, departamentoId } = req.body;
    if (!matricula || !nombre || !apellido || !especialidad || !departamentoId) {
      return res.status(400).json({ ok: false, mensaje: 'Faltan campos obligatorios' });
    }
    const medico = await Medico.create({ matricula, nombre, apellido, especialidad, telefono, departamentoId });
    res.status(201).json({ ok: true, mensaje: 'Médico creado', data: medico });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: 'Error al crear médico', error: error.message });
  }
});

// ─── UPDATE ───────────────────────────────────────────────────────────────────
router.put('/:id', async (req, res) => {
  try {
    const medico = await Medico.findByPk(req.params.id);
    if (!medico) return res.status(404).json({ ok: false, mensaje: 'Médico no encontrado' });
    await medico.update(req.body);
    res.json({ ok: true, mensaje: 'Médico actualizado', data: medico });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: 'Error', error: error.message });
  }
});

// ─── DELETE ───────────────────────────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const medico = await Medico.findByPk(req.params.id);
    if (!medico) return res.status(404).json({ ok: false, mensaje: 'Médico no encontrado' });
    await medico.destroy();
    res.json({ ok: true, mensaje: 'Médico eliminado' });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: 'Error', error: error.message });
  }
});

module.exports = router;
