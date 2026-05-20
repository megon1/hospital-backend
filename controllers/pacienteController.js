const { Paciente, HistorialMedico, CitaMedica, Cama } = require('../models');

// ─── GET ALL ──────────────────────────────────────────────────────────────────
// GET /api/pacientes
const getAllPacientes = async (req, res) => {
  try {
    const pacientes = await Paciente.findAll({
      include: [
        { model: HistorialMedico, as: 'historialMedico' },
        { model: Cama, as: 'camaAsignada' },
      ],
      order: [['apellido', 'ASC']],
    });

    return res.status(200).json({
      ok: true,
      total: pacientes.length,
      data: pacientes,
    });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: 'Error al obtener pacientes', error: error.message });
  }
};

// ─── GET ONE ──────────────────────────────────────────────────────────────────
// GET /api/pacientes/:id
const getPacienteById = async (req, res) => {
  try {
    const { id } = req.params;

    const paciente = await Paciente.findByPk(id, {
      include: [
        {
          model: HistorialMedico,
          as: 'historialMedico',
          include: ['tratamientos'],
        },
        { model: CitaMedica, as: 'citas' },
        { model: Cama, as: 'camaAsignada' },
      ],
    });

    if (!paciente) {
      return res.status(404).json({ ok: false, mensaje: `Paciente con id ${id} no encontrado` });
    }

    return res.status(200).json({ ok: true, data: paciente });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: 'Error al obtener el paciente', error: error.message });
  }
};

// ─── GET BY DNI ───────────────────────────────────────────────────────────────
// GET /api/pacientes/buscar?dni=xxxxx
const getPacienteByDni = async (req, res) => {
  try {
    const { dni } = req.query;

    if (!dni) {
      return res.status(400).json({ ok: false, mensaje: 'El parámetro dni es requerido' });
    }

    const paciente = await Paciente.findOne({
      where: { dni },
      include: [{ model: HistorialMedico, as: 'historialMedico' }],
    });

    if (!paciente) {
      return res.status(404).json({ ok: false, mensaje: `No se encontró paciente con DNI: ${dni}` });
    }

    return res.status(200).json({ ok: true, data: paciente });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: 'Error en la búsqueda', error: error.message });
  }
};

// ─── CREATE ───────────────────────────────────────────────────────────────────
// POST /api/pacientes
const createPaciente = async (req, res) => {
  try {
    const {
      dni,
      nroHistoriaClinica,
      nombre,
      apellido,
      fechaNacimiento,
      direccion,
      telefono,
      contactoEmergenciaNombre,
      contactoEmergenciaTelefono,
      contactoEmergenciaRelacion,
      // Datos opcionales para crear el historial médico inicial
      grupoSanguineo,
      alergias,
    } = req.body;

    // Validaciones básicas
    if (!dni || !nroHistoriaClinica || !nombre || !apellido || !fechaNacimiento) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Faltan datos obligatorios: dni, nroHistoriaClinica, nombre, apellido, fechaNacimiento',
      });
    }

    // Verificar que el DNI o historia clínica no existan ya
    const existe = await Paciente.findOne({ where: { dni } });
    if (existe) {
      return res.status(409).json({ ok: false, mensaje: `Ya existe un paciente con DNI: ${dni}` });
    }

    // Crear el paciente
    const nuevoPaciente = await Paciente.create({
      dni,
      nroHistoriaClinica,
      nombre,
      apellido,
      fechaNacimiento,
      direccion,
      telefono,
      contactoEmergenciaNombre,
      contactoEmergenciaTelefono,
      contactoEmergenciaRelacion,
    });

    // Crear automáticamente el historial médico asociado
    await HistorialMedico.create({
      pacienteId: nuevoPaciente.id,
      grupoSanguineo: grupoSanguineo || null,
      alergias: alergias || null,
    });

    // Devolver el paciente con su historial
    const pacienteConHistorial = await Paciente.findByPk(nuevoPaciente.id, {
      include: [{ model: HistorialMedico, as: 'historialMedico' }],
    });

    return res.status(201).json({
      ok: true,
      mensaje: 'Paciente creado exitosamente',
      data: pacienteConHistorial,
    });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ ok: false, mensaje: 'El DNI o número de historia clínica ya existe', error: error.message });
    }
    return res.status(500).json({ ok: false, mensaje: 'Error al crear el paciente', error: error.message });
  }
};

// ─── UPDATE ───────────────────────────────────────────────────────────────────
// PUT /api/pacientes/:id
const updatePaciente = async (req, res) => {
  try {
    const { id } = req.params;

    const paciente = await Paciente.findByPk(id);
    if (!paciente) {
      return res.status(404).json({ ok: false, mensaje: `Paciente con id ${id} no encontrado` });
    }

    const {
      nombre,
      apellido,
      fechaNacimiento,
      direccion,
      telefono,
      contactoEmergenciaNombre,
      contactoEmergenciaTelefono,
      contactoEmergenciaRelacion,
    } = req.body;

    // Solo actualizar los campos que llegan en el body
    await paciente.update({
      nombre:                    nombre                    ?? paciente.nombre,
      apellido:                  apellido                  ?? paciente.apellido,
      fechaNacimiento:           fechaNacimiento           ?? paciente.fechaNacimiento,
      direccion:                 direccion                 ?? paciente.direccion,
      telefono:                  telefono                  ?? paciente.telefono,
      contactoEmergenciaNombre:  contactoEmergenciaNombre  ?? paciente.contactoEmergenciaNombre,
      contactoEmergenciaTelefono:contactoEmergenciaTelefono?? paciente.contactoEmergenciaTelefono,
      contactoEmergenciaRelacion:contactoEmergenciaRelacion?? paciente.contactoEmergenciaRelacion,
    });

    return res.status(200).json({
      ok: true,
      mensaje: 'Paciente actualizado exitosamente',
      data: paciente,
    });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: 'Error al actualizar el paciente', error: error.message });
  }
};

// ─── DELETE ───────────────────────────────────────────────────────────────────
// DELETE /api/pacientes/:id
const deletePaciente = async (req, res) => {
  try {
    const { id } = req.params;

    const paciente = await Paciente.findByPk(id);
    if (!paciente) {
      return res.status(404).json({ ok: false, mensaje: `Paciente con id ${id} no encontrado` });
    }

    await paciente.destroy(); // El historial se borra en cascada (onDelete: CASCADE)

    return res.status(200).json({
      ok: true,
      mensaje: `Paciente con id ${id} eliminado exitosamente`,
    });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: 'Error al eliminar el paciente', error: error.message });
  }
};

module.exports = {
  getAllPacientes,
  getPacienteById,
  getPacienteByDni,
  createPaciente,
  updatePaciente,
  deletePaciente,
};
