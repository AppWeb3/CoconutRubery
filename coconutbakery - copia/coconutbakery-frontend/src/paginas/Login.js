// PUNTO 9 - Autenticacion de usuarios y CAPTCHA
// PUNTO 10 - Validacion de fortaleza de contrasena
import React, { useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import api from '../servicios/api';
import './Login.css';

const Login = ({ onLogin }) => {
    // Variables que guardan lo que escribe el usuario
    const [usuario, setUsuario] = useState('');
    const [password, setPassword] = useState('');
    const [captcha, setCaptcha] = useState(false);
    const [mensaje, setMensaje] = useState('');
    const [fortaleza, setFortaleza] = useState('');
    // Variable que controla si estamos en modo login o registro
    const [modoRegistro, setModoRegistro] = useState(false);

    // PUNTO 10 - Verifica la fortaleza de la contrasena mientras escribe
    const verificarFortaleza = (pass) => {
        if (pass.length < 6) setFortaleza('Debil');
        else if (pass.length < 10) setFortaleza('Intermedia');
        else setFortaleza('Fuerte');
    };

    // Funcion que se ejecuta cuando hace clic en Iniciar sesion
    const handleLogin = async () => {
        // Validacion - campos obligatorios
        if (!usuario) return setMensaje('El usuario es obligatorio');
        if (!password) return setMensaje('La contrasena es obligatoria');
        // PUNTO 9 - Verifica que el CAPTCHA este completado
        if (!captcha) return setMensaje('Por favor completa el CAPTCHA');
        try {
            // Manda las credenciales al backend
            const res = await api.post('/usuarios/login', { usuario, password });
            // PUNTO 11 - Registra el log de ingreso con fecha y hora
            await api.post('/logs', {
                usuario,
                ip: '127.0.0.1',
                evento: 'ingreso',
                browser: navigator.userAgent,
                fecha: new Date()
            });
            // Si el login fue exitoso pasa al menu principal
            onLogin(res.data.usuario, res.data.rol);
        } catch (error) {
            setMensaje(error.response?.data?.mensaje || 'Error al iniciar sesion');
        }
    };

    // Funcion que se ejecuta cuando hace clic en Registrarse
    const handleRegistro = async () => {
        // Validacion - campos obligatorios
        if (!usuario) return setMensaje('El usuario es obligatorio');
        if (!password) return setMensaje('La contrasena es obligatoria');
        // Validacion - fortaleza de contrasena
        if (password.length < 6) return setMensaje('La contrasena es muy debil');
        try {
            // Manda usuario y password al backend
            const res = await api.post('/usuarios/registro', { usuario, password });
            setMensaje('Registrado exitosamente - Contrasena ' + res.data.fortaleza);
            // Cambia a modo login despues de registrarse
            setModoRegistro(false);
        } catch (error) {
            setMensaje(error.response?.data?.mensaje || 'Error al registrarse');
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">

                {/* Titulo y subtitulo */}
                <h2 className="login-titulo">Coconut Bakery</h2>
                <p className="login-subtitulo">Sistema de gestion de productos</p>

                {/* Mensaje de exito o error */}
                {mensaje && <p className="login-error">{mensaje}</p>}

                {/* Campo de usuario */}
                <input
                    className="login-input"
                    placeholder="Usuario"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value)}
                />

                {/* Campo de contrasena con verificacion de fortaleza */}
                <input
                    className="login-input"
                    type="password"
                    placeholder="Contrasena"
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                        verificarFortaleza(e.target.value);
                    }}
                />

                {/* PUNTO 10 - Muestra la fortaleza de la contrasena */}
                {fortaleza && <p className="login-fortaleza">{fortaleza}</p>}

                {/* PUNTO 9 - CAPTCHA solo en modo login */}
                {!modoRegistro && (
                    <ReCAPTCHA
                        sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                        onChange={() => setCaptcha(true)}
                        theme="light"
                        size="normal"
                    />
                )}

                {/* Boton principal - cambia segun el modo */}
                {modoRegistro ? (
                    <button className="login-boton" onClick={handleRegistro}>
                        Registrarse
                    </button>
                ) : (
                    <button className="login-boton" onClick={handleLogin}>
                        Iniciar sesion
                    </button>
                )}

                {/* Enlace para cambiar entre login y registro */}
                <p style={{ textAlign: 'center', fontSize: '13px', color: '#718096' }}>
                    {modoRegistro ? '¿Ya tienes cuenta? ' : '¿No tienes cuenta? '}
                    <span
                        style={{ color: '#8B4513', cursor: 'pointer' }}
                        onClick={() => { setModoRegistro(!modoRegistro); setMensaje(''); }}
                    >
                        {modoRegistro ? 'Iniciar sesion' : 'Registrarme'}
                    </span>
                </p>

            </div>
        </div>
    );
};

export default Login;