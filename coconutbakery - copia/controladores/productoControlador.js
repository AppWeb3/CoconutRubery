import { check, validationResult } from 'express-validator';
import Producto from '../modelos/productoModelo.js';

// Trae todos los productos activos
export const obtProductos = async (req, res) => {
    try {
        const productos = await Producto.findAll({
            where: { estado: 1 }
        });
        res.status(200).json(productos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Trae un producto por su ID
export const obtProducto = async (req, res) => {
    try {
        const producto = await Producto.findByPk(req.params.id);
        if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
        res.status(200).json(producto);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Crea un producto nuevo
export const crearProducto = async (req, res) => {
    try {
        // PUNTO 6 - Validacion de campos
        await check('nombre').notEmpty().withMessage('El nombre no puede ir vacio').run(req);
        await check('precio').notEmpty().withMessage('El precio no puede ir vacio').run(req);
        const errores = validationResult(req);
        if (!errores.isEmpty()) return res.status(400).json({ mensaje: errores.array() });

        const producto = await Producto.create(req.body);
        res.status(201).json(producto);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Modifica un producto existente
export const modificarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByPk(req.params.id);
        if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });

        await check('nombre').notEmpty().withMessage('El nombre no puede ir vacio').run(req);
        const errores = validationResult(req);
        if (!errores.isEmpty()) return res.status(400).json({ mensaje: errores.array() });

        await producto.update(req.body);
        res.status(200).json(producto);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// PUNTO 3 - Eliminacion logica
export const borrarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByPk(req.params.id);
        if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });

        await producto.update({ estado: 0 });
        res.status(200).json({ mensaje: 'Producto eliminado logicamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// AÑADIDO - Trae todos los productos eliminados
export const obtProductosEliminados = async (req, res) => {
    try {
        const productos = await Producto.findAll({
            where: { estado: 0 }  // solo los eliminados
        });
        res.status(200).json(productos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// AÑADIDO - Restaura un producto eliminado
export const restaurarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByPk(req.params.id);
        if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
        // Cambia el estado de 0 a 1
        await producto.update({ estado: 1 });
        res.status(200).json({ mensaje: 'Producto restaurado exitosamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};