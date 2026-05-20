const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// ─── ENFERMERO/A ──────────────────────────────────────────────────────────────
const Enfermero = sequelize.define('Enfermero', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  legajo: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
    comment: 'Número de legajo único del enfermero/a',
  },
  nombre: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  apellido: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  telefono: {
    type: DataTypes.STRING(20),
    allowNull: true,
  },
}, {
  tableName: 'enfermeros',
  timestamps: true,
});

// ─── TURNO DE ENFERMERÍA (tabla intermedia) ───────────────────────────────────
// Relaciona Enfermero <-> Sala con datos del turno
const TurnoEnfermeria = sequelize.define('TurnoEnfermeria', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  // enfermeroId: FK a Enfermero
  // salaId: FK a Sala
  turno: {
    type: DataTypes.ENUM('mañana', 'tarde', 'noche'),
    allowNull: false,
  },
  fechaInicio: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  fechaFin: {
    type: DataTypes.DATEONLY,
    allowNull: true,
    comment: 'Null si la asignación está activa',
  },
  horaEntrada: {
    type: DataTypes.TIME,
    allowNull: false,
  },
  horaSalida: {
    type: DataTypes.TIME,
    allowNull: false,
  },
}, {
  tableName: 'turnos_enfermeria',
  timestamps: true,
});

module.exports = { Enfermero, TurnoEnfermeria };
