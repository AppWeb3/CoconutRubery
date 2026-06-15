// PUNTO 7 - Reporte en PDF
import React, { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import api from '../servicios/api';
import './Reporte.css';

const Reporte = () => {
    // Lista de productos para el reporte
    const [productos, setProductos] = useState([]);

    // Se ejecuta automaticamente cuando carga la pagina
    useEffect(() => {
        obtenerProductos();
    }, []);

    // Trae todos los productos del backend
    const obtenerProductos = async () => {
        const res = await api.get('/productos');
        setProductos(res.data);
    };

    // PUNTO 7 - Genera y descarga el reporte en PDF
    const generarPDF = () => {
        const doc = new jsPDF();

        // Titulo del reporte
        doc.setFontSize(18);
        doc.text('Coconut Bakery - Reporte de Productos', 20, 20);

        // Fecha del reporte
        doc.setFontSize(11);
        doc.text('Fecha: ' + new Date().toLocaleDateString(), 20, 30);
        doc.text('Total de productos: ' + productos.length, 20, 38);

        // Encabezados de la tabla
        doc.setFontSize(12);
        doc.text('Nombre', 20, 52);
        doc.text('Precio', 90, 52);
        doc.text('Categoria', 130, 52);
        doc.line(20, 55, 190, 55);

        // Filas de productos
        let y = 63;
        productos.forEach((p) => {
            doc.text(p.nombre, 20, y);
            doc.text('$' + p.precio, 90, y);
            doc.text(p.categoria || 'Sin categoria', 130, y);
            y += 10;
        });

        // Descarga el PDF
        doc.save('reporte-coconutbakery.pdf');
    };

    return (
        <div className="reporte-container">
            <h2 className="reporte-titulo">Reporte de Productos</h2>
           

            {/* Tabla de productos */}
            <table className="reporte-tabla">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th>Descripcion</th>
                        <th>Categoria</th>
                    </tr>
                </thead>
                <tbody>
                    {productos.map((p) => (
                        <tr key={p.id}>
                            <td>{p.nombre}</td>
                            <td>Bs. {p.precio}</td>
                            <td>{p.descripcion}</td>
                            <td>{p.categoria}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* PUNTO 7 - Boton para generar el PDF */}
            <button className="reporte-boton" onClick={generarPDF}>
                Descargar PDF
            </button>
        </div>
    );
};

export default Reporte;