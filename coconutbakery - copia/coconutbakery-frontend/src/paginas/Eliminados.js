// Pagina para ver y restaurar productos eliminados
import React, { useState, useEffect } from 'react';
import api from '../servicios/api';
import './Eliminados.css';

const Eliminados = () => {
    // Lista de productos eliminados
    const [eliminados, setEliminados] = useState([]);
    // Mensaje de exito o error
    const [mensaje, setMensaje] = useState('');

    // Se ejecuta automaticamente cuando carga la pagina
    useEffect(() => {
        obtenerEliminados();
    }, []);

    // Trae todos los productos eliminados del backend
    const obtenerEliminados = async () => {
        const res = await api.get('/productos/eliminados/lista');
        setEliminados(res.data);
    };

    // Restaura un producto cambiando su estado a 1
    const restaurar = async (id) => {
        await api.patch(`/productos/restaurar/${id}`);
        setMensaje('Producto restaurado exitosamente');
        obtenerEliminados();
    };

    return (
        <div className="eliminados-container">
            <h2 className="eliminados-titulo">Productos Eliminados</h2>
            {mensaje && <p className="eliminados-mensaje">{mensaje}</p>}

            {/* Tabla de productos eliminados */}
            {eliminados.length === 0 ? (
                <p className="eliminados-vacio">No hay productos eliminados</p>
            ) : (
                <table className="eliminados-tabla">
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Precio (Bs.)</th>
                            <th>Descripcion</th>
                            <th>Categoria</th>
                            <th>Accion</th>
                        </tr>
                    </thead>
                    <tbody>
                        {eliminados.map((p) => (
                            <tr key={p.id}>
                                <td>{p.nombre}</td>
                                <td>Bs. {p.precio}</td>
                                <td>{p.descripcion}</td>
                                <td>{p.categoria}</td>
                                <td>
                                    {/* Boton para restaurar el producto */}
                                    <button className="btn-restaurar" onClick={() => restaurar(p.id)}>
                                        Restaurar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default Eliminados;