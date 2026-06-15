import { DataTypes } from 'sequelize';
import { sequelize } from '../config/bd.js';

// PUNTO 11 - Modelo de logs de acceso
const Log = sequelize.define('Log', {
    // ID autoincremental
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // Nombre del usuario que ingreso o salio
    usuario: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    // Direccion IP desde donde se conecto
    ip: {
        type: DataTypes.STRING(50),
        allowNull: true
    },
    // Tipo de evento: ingreso o salida
    evento: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    // Navegador que uso el usuario
    browser: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    // PUNTO 11 - Fecha y hora exacta del evento
    fecha: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    timestamps: false,
    tableName: 'logs'
});

export default Log;