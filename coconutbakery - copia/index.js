// ============================================
// Coconut Bakery - Sistema de gestion de productos
// para panaderia y pasteleria
// PUNTO 1 - Objetivo bien definido
// ============================================

// PUNTO 5 - Backend en NodeJS con Express
import express from 'express';
import cors from 'cors';
import { sequelize } from './config/bd.js';

// Importamos las rutas de cada seccion
import productoRutas from './rutas/productoRutas.js';
import usuarioRutas from './rutas/usuarioRutas.js';
import logRutas from './rutas/logRutas.js';

// Importamos los modelos para que Sequelize cree las tablas automaticamente
import './modelos/productoModelo.js';
import './modelos/usuarioModelo.js';
import './modelos/logModelo.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());


// PUNTO 2 - Rutas del sistema (menu)
app.use('/tienda/productos', productoRutas);
app.use('/tienda/usuarios', usuarioRutas);
app.use('/tienda/logs', logRutas);

// PUNTO 5 - Funcion que conecta a la base de datos
const conectaDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Conectado a MySQL.');
        await sequelize.sync();
        console.log('Modelos sincronizados.');
    } catch (error) {
        console.error('Error de conexion:', error);
        process.exit(1);
    }
};

conectaDB();

const PUERTO = 3001;
app.listen(PUERTO, () => {
    console.log(`Servidor en http://localhost:${PUERTO}`);
});