import express from 'express';
import {
    obtProductos,
    obtProducto,
    crearProducto,
    modificarProducto,
    borrarProducto,
    obtProductosEliminados,
    restaurarProducto 
} from '../controladores/productoControlador.js';

const rutas = express.Router();

// Trae todos los productos activos
rutas.get('/', obtProductos);

rutas.get('/eliminados/lista', obtProductosEliminados);

// Trae un producto por su ID
rutas.get('/:id', obtProducto);

// Crea un producto nuevo
rutas.post('/', crearProducto);

rutas.patch('/restaurar/:id', restaurarProducto);

// Modifica un producto existente
rutas.patch('/:id', modificarProducto);

// Elimina logicamente un producto
rutas.delete('/:id', borrarProducto);

export default rutas;