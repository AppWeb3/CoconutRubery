import express from 'express';
import { crearLog } from '../controladores/logControlador.js';

const rutas = express.Router();

// PUNTO 11 - Registra un log de acceso
rutas.post('/', crearLog);

export default rutas;