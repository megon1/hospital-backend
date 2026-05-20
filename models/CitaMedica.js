const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CitaMedica = sequelize.define('CitaMedica', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  // pacienteId: FK a Paciente
  // medicoId: FK a Medico
  // departamentoId: FK a Departamento
  fecha: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  hora: {
    type: DataTypes.TIME,
    allowNull: false,
  },
  motivoConsulta: {
    type: DataTypes.TEXT,
    allowNull: false,
    comment: 'Motivo por el cual el paciente solicita la cita',
  },
  diagnostico: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: 'Resumen o diagnóstico registrado después de la consulta',
  },
  estado: {
    type: DataTypes.ENUM('programada', 'completada', 'cancelada', 'no_asistio'),
    allowNull: false,
    defaultValue: 'programada',
  },
}, {
  tableName: 'citas_medicas',
  timestamps: true,
});

module.exports = CitaMedica;
