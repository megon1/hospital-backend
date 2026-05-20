const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const HistorialMedico = sequelize.define('HistorialMedico', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  // pacienteId: FK a Paciente (se define en asociaciones) — relación 1:1
  observacionesGenerales: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: 'Notas generales del historial del paciente',
  },
  alergias: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  antecedentesPersonales: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: 'Enfermedades previas, cirugías, etc.',
  },
  antecedentesFamiliares: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  grupoSanguineo: {
    type: DataTypes.STRING(10),
    allowNull: true,
    comment: 'Ej: A+, O-, AB+',
  },
}, {
  tableName: 'historiales_medicos',
  timestamps: true,
});

module.exports = HistorialMedico;
