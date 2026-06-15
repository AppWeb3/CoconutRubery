import bcrypt from 'bcryptjs';
import Usuario from '../modelos/usuarioModelo.js';

// PUNTO 9 y 10 - Registro con contrasena encriptada y validacion de fortaleza
export const registro = async (req, res) => {
    // Recibe usuario, password y rol del frontend
    const { usuario, password, rol } = req.body;
    try {
        // Verifica si el usuario ya existe
        const existe = await Usuario.findOne({ where: { usuario } });
        if (existe) return res.status(400).json({ mensaje: 'El usuario ya existe' });

        // PUNTO 10 - Validacion de fortaleza de contrasena
        let fortaleza = '';
        if (password.length < 6) {
            fortaleza = 'debil';
        } else if (password.length < 10) {
            fortaleza = 'intermedia';
        } else {
            fortaleza = 'fuerte';
        }

        // PUNTO 10 - Encriptacion de contrasena
        const salt = await bcrypt.genSalt(10);
        const passwordEncriptada = await bcrypt.hash(password, salt);

        // Guarda el usuario con el rol que eligio
        await Usuario.create({ usuario, password: passwordEncriptada, rol: rol || 'trabajador' });

        res.status(201).json({ mensaje: 'Usuario registrado exitosamente', fortaleza });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// PUNTO 9 - Login de usuario
export const login = async (req, res) => {
    const { usuario, password } = req.body;
    try {
        // Busca el usuario en la base de datos
        const userBD = await Usuario.findOne({ where: { usuario } });
        if (!userBD) return res.status(404).json({ mensaje: 'Usuario no encontrado' });

        // Verifica la contrasena
        const passwordValida = await bcrypt.compare(password, userBD.password);
        if (!passwordValida) return res.status(401).json({ mensaje: 'Contrasena incorrecta' });

        // Devuelve el usuario y su rol
        res.status(200).json({ mensaje: 'Login exitoso', usuario: userBD.usuario, rol: userBD.rol });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};