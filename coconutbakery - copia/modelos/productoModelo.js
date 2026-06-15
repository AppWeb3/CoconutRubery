import { DataTypes } from 'sequelize';
import { sequelize } from '../config/bd.js';

// PUNTO 3 - Modelo de productos con eliminacion logica
const Producto = sequelize.define('Producto', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false      // Campo obligatorio
    },
    precio: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false      // Campo obligatorio
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true       // Campo opcional
    },
    categoria: {
        type: DataTypes.STRING(50),
        allowNull: true       // Pan, Pastel, Galleta, etc.
    },
    estado: {
        type: DataTypes.TINYINT,
        defaultValue: 1       // 1 = activo, 0 = eliminado logicamente
    }
}, {
    timestamps: false,
    tableName: 'productos'
});

export default Producto;