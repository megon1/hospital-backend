const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// ─── SALA DE HOSPITALIZACIÓN ──────────────────────────────────────────────────
const Sala = sequelize.define('Sala', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  // departamentoId: FK a Departamento
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
    comment: 'Ej: Sala 3 - Cardiología, UCI Pediátrica',
  },
  capacidadTotal: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    comment: 'Número total de camas en la sala',
  },
}, {
  tableName: 'salas',
  timestamps: true,
});

// ─── CAMA ─────────────────────────────────────────────────────────────────────
const Cama = sequelize.define('Cama', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  // salaId: FK a Sala
  // pacienteId: FK a Paciente (nullable — solo cuando está ocupada)
  numeroCama: {
    type: DataTypes.STRING(10),
    allowNull: false,
    comment: 'Número o código único de la cama dentro de la sala',
  },
  estado: {
    type: DataTypes.ENUM('libre', 'ocupada', 'en_mantenimiento'),
    allowNull: false,
    defaultValue: 'libre',
  },
  fechaOcupacion: {
    type: DataTypes.DATEONLY,
    allowNull: true,
    comment: 'Fecha desde la que el paciente ocupa la cama',
  },
}, {
  tableName: 'camas',
  timestamps: true,
});

module.exports = { Sala, Cama };
