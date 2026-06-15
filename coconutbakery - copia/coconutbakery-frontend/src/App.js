// Archivo principal que conecta login, menu y paginas
import React, { useState } from 'react';
import Login from './paginas/Login';
import Menu from './componentes/Menu';
import Productos from './paginas/Productos';
import Grafico from './paginas/Grafico';
import Reporte from './paginas/Reporte';
import Eliminados from './paginas/Eliminados';
import api from './servicios/api';

const App = () => {
    // Usuario logueado, si es null muestra el login
    const [usuario, setUsuario] = useState(null);
    // Rol del usuario logueado
    const [rol, setRol] = useState(null);
    // Pagina activa del menu
    const [pagina, setPagina] = useState('productos');

    // Funcion que se ejecuta cuando el login es exitoso
    const handleLogin = (nombreUsuario, rolUsuario) => {
        setUsuario(nombreUsuario);
        // Guarda el rol del usuario
        setRol(rolUsuario);
    };

    // PUNTO 11 - Registra el log de salida y limpia la sesion
    const handleLogout = async () => {
        await api.post('/logs', {
            usuario,
            ip: '127.0.0.1',
            evento: 'salida',
            browser: navigator.userAgent,
            fecha: new Date()
        });
        setUsuario(null);
        setRol(null);
        setPagina('productos');
    };

    // Si no hay usuario muestra el login
    if (!usuario) {
        return <Login onLogin={handleLogin} />;
    }

    // Renderiza la pagina activa
    const renderPagina = () => {
        if (pagina === 'productos') return <Productos />;
        if (pagina === 'grafico') return <Grafico />;
        // PUNTO 9 - Solo administrador puede ver estas paginas
        if (pagina === 'reporte' && rol === 'administrador') return <Reporte />;
        if (pagina === 'eliminados' && rol === 'administrador') return <Eliminados />;
    };

    return (
        <div>
            {/* Pasa el rol al menu para mostrar u ocultar opciones */}
            <Menu usuario={usuario} rol={rol} onNavegar={setPagina} onLogout={handleLogout} />
            {renderPagina()}
        </div>
    );
};

export default App;