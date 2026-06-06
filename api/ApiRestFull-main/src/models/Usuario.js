
import sequelize from '../config/config.js';
import { DataTypes } from 'sequelize';

const Usuario = sequelize.define('Usuario', {
  nombre: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
  }
});

export default Usuario;