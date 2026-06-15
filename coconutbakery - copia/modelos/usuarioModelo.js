import { DataTypes } from 'sequelize';
import { sequelize } from '../config/bd.js';

// PUNTO 9 y 10 - Modelo de usuarios con contrasena encriptada
const Usuario = sequelize.define('Usuario', {
    // ID autoincremental
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // Nombre de usuario unico
    usuario: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },
    // PUNTO 10 - Contrasena guardada encriptada
    password: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    // Rol del usuario en el sistema
    rol: {
        type: DataTypes.STRING(50),
        defaultValue: 'trabajador' // cambiado de vendedor a usuario
    }
}, {
    timestamps: false,
    tableName: 'usuarios'
});

export default Usuario;