const sequelize = require('../config/database');

// ─── IMPORTAR TODOS LOS MODELOS ───────────────────────────────────────────────
const Departamento   = require('./Departamento');
const Medico         = require('./Medico');
const Paciente       = require('./Paciente');
const HistorialMedico = require('./HistorialMedico');
const CitaMedica     = require('./CitaMedica');
const { Sala, Cama } = require('./Hospitalizacion');
const Tratamiento    = require('./Tratamiento');
const { Enfermero, TurnoEnfermeria } = require('./Enfermeria');

// ─── ASOCIACIONES ─────────────────────────────────────────────────────────────

// Departamento <-> Médico (jefe de departamento)
// Un médico puede ser jefe de un departamento
Departamento.belongsTo(Medico, {
  foreignKey: { name: 'jefeDepartamentoId', allowNull: true },
  as: 'jefeDepartamento',
});
// Un médico puede jefaturar un departamento
Medico.hasOne(Departamento, {
  foreignKey: 'jefeDepartamentoId',
  as: 'departamentoQueJefatura',
});

// Médico pertenece a un departamento principal
Medico.belongsTo(Departamento, {
  foreignKey: { name: 'departamentoId', allowNull: false },
  as: 'departamentoPrincipal',
});
Departamento.hasMany(Medico, {
  foreignKey: 'departamentoId',
  as: 'medicos',
});

// Paciente tiene un HistorialMedico (1:1)
Paciente.hasOne(HistorialMedico, {
  foreignKey: { name: 'pacienteId', allowNull: false },
  as: 'historialMedico',
  onDelete: 'CASCADE',
});
HistorialMedico.belongsTo(Paciente, {
  foreignKey: 'pacienteId',
  as: 'paciente',
});

// Cita Médica: Paciente + Médico + Departamento
CitaMedica.belongsTo(Paciente, {
  foreignKey: { name: 'pacienteId', allowNull: false },
  as: 'paciente',
});
Paciente.hasMany(CitaMedica, {
  foreignKey: 'pacienteId',
  as: 'citas',
});

CitaMedica.belongsTo(Medico, {
  foreignKey: { name: 'medicoId', allowNull: false },
  as: 'medico',
});
Medico.hasMany(CitaMedica, {
  foreignKey: 'medicoId',
  as: 'citas',
});

CitaMedica.belongsTo(Departamento, {
  foreignKey: { name: 'departamentoId', allowNull: false },
  as: 'departamento',
});
Departamento.hasMany(CitaMedica, {
  foreignKey: 'departamentoId',
  as: 'citas',
});

// Sala pertenece a un Departamento
Sala.belongsTo(Departamento, {
  foreignKey: { name: 'departamentoId', allowNull: false },
  as: 'departamento',
});
Departamento.hasMany(Sala, {
  foreignKey: 'departamentoId',
  as: 'salas',
});

// Cama pertenece a una Sala
Cama.belongsTo(Sala, {
  foreignKey: { name: 'salaId', allowNull: false },
  as: 'sala',
});
Sala.hasMany(Cama, {
  foreignKey: 'salaId',
  as: 'camas',
});

// Cama puede estar ocupada por un Paciente
Cama.belongsTo(Paciente, {
  foreignKey: { name: 'pacienteId', allowNull: true },
  as: 'paciente',
});
Paciente.hasOne(Cama, {
  foreignKey: 'pacienteId',
  as: 'camaAsignada',
});

// Tratamiento -> HistorialMedico y Medico
Tratamiento.belongsTo(HistorialMedico, {
  foreignKey: { name: 'historialMedicoId', allowNull: false },
  as: 'historialMedico',
});
HistorialMedico.hasMany(Tratamiento, {
  foreignKey: 'historialMedicoId',
  as: 'tratamientos',
});

Tratamiento.belongsTo(Medico, {
  foreignKey: { name: 'medicoId', allowNull: false },
  as: 'medicoIndicador',
});
Medico.hasMany(Tratamiento, {
  foreignKey: 'medicoId',
  as: 'tratamientosIndicados',
});

// TurnoEnfermeria: Enfermero <-> Sala (N:M con datos de turno)
TurnoEnfermeria.belongsTo(Enfermero, {
  foreignKey: { name: 'enfermeroId', allowNull: false },
  as: 'enfermero',
});
Enfermero.hasMany(TurnoEnfermeria, {
  foreignKey: 'enfermeroId',
  as: 'turnos',
});

TurnoEnfermeria.belongsTo(Sala, {
  foreignKey: { name: 'salaId', allowNull: false },
  as: 'sala',
});
Sala.hasMany(TurnoEnfermeria, {
  foreignKey: 'salaId',
  as: 'turnosEnfermeria',
});

// ─── EXPORTAR TODO ────────────────────────────────────────────────────────────
module.exports = {
  sequelize,
  Departamento,
  Medico,
  Paciente,
  HistorialMedico,
  CitaMedica,
  Sala,
  Cama,
  Tratamiento,
  Enfermero,
  TurnoEnfermeria,
};
