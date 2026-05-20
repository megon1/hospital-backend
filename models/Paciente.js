const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Paciente = sequelize.define('Paciente', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  dni: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true,
    comment: 'Documento Nacional de Identidad',
  },
  nroHistoriaClinica: {
    type: DataTypes.STRING(30),
    allowNull: false,
    unique: true,
    comment: 'Número único de historia clínica',
  },
  nombre: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  apellido: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  fechaNacimiento: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  direccion: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  telefono: {
    type: DataTypes.STRING(20),
    allowNull: true,
  },
  // Contacto de emergencia
  contactoEmergenciaNombre: {
    type: DataTypes.STRING(200),
    allowNull: true,
  },
  contactoEmergenciaTelefono: {
    type: DataTypes.STRING(20),
    allowNull: true,
  },
  contactoEmergenciaRelacion: {
    type: DataTypes.STRING(50),
    allowNull: true,
    comment: 'Ej: madre, esposo, hijo',
  },
}, {
  tableName: 'pacientes',
  timestamps: true,
});

module.exports = Paciente;
