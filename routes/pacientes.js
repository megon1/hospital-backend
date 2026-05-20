const express = require('express');
const router = express.Router();
const {
  getAllPacientes,
  getPacienteById,
  getPacienteByDni,
  createPaciente,
  updatePaciente,
  deletePaciente,
} = require('../controllers/pacienteController');

// GET /api/pacientes/buscar?dni=xxxxx  ← debe ir ANTES de /:id
router.get('/buscar', getPacienteByDni);

// GET    /api/pacientes       → listar todos
// POST   /api/pacientes       → crear nuevo paciente
router.get('/', getAllPacientes);
router.post('/', createPaciente);

// GET    /api/pacientes/:id   → obtener uno por ID
// PUT    /api/pacientes/:id   → actualizar
// DELETE /api/pacientes/:id   → eliminar
router.get('/:id', getPacienteById);
router.put('/:id', updatePaciente);
router.delete('/:id', deletePaciente);

module.exports = router;
