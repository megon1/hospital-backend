const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Medico = sequelize.define('Medico', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  matricula: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
    comment: 'Número de matrícula profesional único',
  },
  nombre: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  apellido: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  especialidad: {
    type: DataTypes.STRING(100),
    allowNull: false,
    comment: 'Especialidad principal del médico',
  },
  telefono: {
    type: DataTypes.STRING(20),
    allowNull: true,
  },
  // departamentoId: FK al departamento principal (se define en asociaciones)
}, {
  tableName: 'medicos',
  timestamps: true,
});

module.exports = Medico;
