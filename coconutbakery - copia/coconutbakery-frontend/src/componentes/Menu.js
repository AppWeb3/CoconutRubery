// PUNTO 2 - Menu de navegacion del sistema
import React from 'react';
import './Menu.css';

const Menu = ({ usuario, rol, onNavegar, onLogout }) => {
    return (
        <div className="menu-container">
            {/* Logo de la panaderia */}
            <h2 className="menu-logo">Coconut Bakery</h2>
            <nav className="menu-nav">
                {/* Opciones para todos */}
                <button className="menu-boton" onClick={() => onNavegar('productos')}>
                    Productos
                </button>
                <button className="menu-boton" onClick={() => onNavegar('grafico')}>
                    Estadisticas
                </button>
                {/* PUNTO 9 - Solo administrador */}
                {rol === 'administrador' && (
                    <button className="menu-boton" onClick={() => onNavegar('eliminados')}>
                        Productos Eliminados
                    </button>
                )}
                {/* PUNTO 9 - Solo administrador */}
                {rol === 'administrador' && (
                    <button className="menu-boton" onClick={() => onNavegar('reporte')}>
                        Reporte PDF
                    </button>
                )}
                {/* Boton para cerrar sesion */}
                <button className="menu-boton-salir" onClick={onLogout}>
                    Salir
                </button>
            </nav>
        </div>
    );
};

export default Menu;