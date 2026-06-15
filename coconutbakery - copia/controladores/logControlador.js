import Log from '../modelos/logModelo.js';

// PUNTO 11 - Registra un log de acceso
export const crearLog = async (req, res) => {
    try {
        await Log.create(req.body);
        res.status(201).json({ mensaje: 'Log de acceso registrado' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};