const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Tratamiento = sequelize.define('Tratamiento', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  // historialMedicoId: FK a HistorialMedico
  // medicoId: FK al médico que lo indicó
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: false,
    comment: 'Descripción del tratamiento: medicamento, terapia, procedimiento, etc.',
  },
  tipo: {
    type: DataTypes.ENUM('medicamento', 'terapia', 'procedimiento', 'otro'),
    allowNull: false,
    defaultValue: 'otro',
  },
  dosis: {
    type: DataTypes.STRING(100),
    allowNull: true,
    comment: 'Ej: 500mg cada 8hs',
  },
  fechaInicio: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  fechaFin: {
    type: DataTypes.DATEONLY,
    allowNull: true,
    comment: 'Null si el tratamiento es indefinido o continuo',
  },
  observaciones: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'tratamientos',
  timestamps: true,
});

module.exports = Tratamiento;
