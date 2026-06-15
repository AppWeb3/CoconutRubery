import express from 'express';
import {
    registro,
    login
} from '../controladores/usuarioControlador.js';

const rutas = express.Router();

// Registra un usuario nuevo
rutas.post('/registro', registro);

// Inicia sesion de un usuario
rutas.post('/login', login);

export default rutas;