const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Departamento = sequelize.define('Departamento', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    comment: 'Ej: Cardiología, Pediatría, Cirugía',
  },
  // jefeDepartamentoId se agrega como FK en las asociaciones (apunta a Medico)
}, {
  tableName: 'departamentos',
  timestamps: true,
});

module.exports = Departamento;
