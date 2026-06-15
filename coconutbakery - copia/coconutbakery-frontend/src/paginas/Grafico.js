// PUNTO 8 - Grafico estadistico de productos
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import api from '../servicios/api';
import './Grafico.css';

const Grafico = () => {
    // Datos que se mostraran en el grafico
    const [datos, setDatos] = useState([]);

    // Se ejecuta automaticamente cuando carga la pagina
    useEffect(() => {
        obtenerDatos();
    }, []);

    // Trae los productos y los cuenta por categoria
    const obtenerDatos = async () => {
        const res = await api.get('/productos');
        const productos = res.data;

        // Contamos cuantos productos hay por categoria
        const conteo = {};
        productos.forEach((p) => {
            const cat = p.categoria || 'Sin categoria';
            conteo[cat] = (conteo[cat] || 0) + 1;
        });

        // Convertimos el conteo en formato que recharts entiende
        const datos = Object.keys(conteo).map((cat) => ({
            nombre: cat,
            cantidad: conteo[cat]
        }));

        setDatos(datos);
    };

    return (
        <div className="grafico-container">
            {/* PUNTO 8 - Grafico de barras por categoria */}
            <h2 className="grafico-titulo">Estadisticas de Productos</h2>
            <p>Productos agrupados por categoria</p>
            <BarChart width={500} height={350} data={datos}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nombre" />
                {/* numero s de la columna vertical */}
                <YAxis /> 

                <Tooltip />
                <Legend />
                <Bar dataKey="cantidad" fill="#b795ba" />
            </BarChart>
        </div>
    );
};

export default Grafico;