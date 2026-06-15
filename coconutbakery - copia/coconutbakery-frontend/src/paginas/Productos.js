// PUNTO 3 - CRUD de productos con eliminacion logica
import React, { useState, useEffect } from 'react';
import api from '../servicios/api';
import './Productos.css'; // Importamos los estilos

const Productos = () => {
    // Lista de productos que viene del backend
    const [productos, setProductos] = useState([]);

    // Datos del formulario
    const [form, setForm] = useState({ nombre: '', precio: '', descripcion: '', categoria: '' });

    // ID del producto que se esta editando
    const [editId, setEditId] = useState(null);

    // Mensaje de exito o error
    const [mensaje, setMensaje] = useState('');

    // Se ejecuta automaticamente cuando carga la pagina
    useEffect(() => {
        obtenerProductos();
    }, []);

    // Trae todos los productos del backend
    const obtenerProductos = async () => {
        const res = await api.get('/productos');
        setProductos(res.data);
    };

    // Crea o actualiza un producto segun si estamos editando o no
    const guardarProducto = async () => {
        // PUNTO 6 - Validacion de campos obligatorios
        if (!form.nombre) return setMensaje('El nombre es obligatorio');
        if (!form.precio) return setMensaje('El precio es obligatorio');
         if (isNaN(form.precio)) return setMensaje('El precio debe ser solo numeros');
        if (form.precio <= 0) return setMensaje('El precio debe ser mayor a 0');
        if (!form.categoria) return setMensaje('La categoria es obligatoria');  // <-- AQUI
        if (!form.descripcion) return setMensaje('La descripcion es obligatoria');
        try {
            if (editId) {
                // Si estamos editando, manda PATCH
                await api.patch(`/productos/${editId}`, form);
                setMensaje('Producto actualizado exitosamente');
            } else {
                // Si es nuevo, manda POST
                await api.post('/productos', form);
                setMensaje('Producto creado exitosamente');
            }
            // Limpia el formulario
            setForm({ nombre: '', precio: '', descripcion: '', categoria: '' });
            setEditId(null);
            obtenerProductos();
        } catch (error) {
            setMensaje(error.response?.data?.mensaje || 'Error');
        }
    };

    // Carga los datos del producto en el formulario para editarlo
    const editarProducto = (producto) => {
        setForm({ nombre: producto.nombre, precio: producto.precio, descripcion: producto.descripcion, categoria: producto.categoria });
        setEditId(producto.id);
    };

    // PUNTO 3 - Eliminacion logica del producto
    const eliminarProducto = async (id) => {
        await api.delete(`/productos/${id}`);
        setMensaje('Producto eliminado');
        obtenerProductos();
    };

    return (
        <div className="productos-container">
            <h2 className="productos-titulo">Gestion de Productos</h2>
            {mensaje && <p className="productos-mensaje">{mensaje}</p>}

            {/* Formulario para agregar o editar productos */}
            <div className="productos-form">
                <input
                    className="productos-input"
                    placeholder="Nombre *"
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                />
                <input
                    className="productos-input"
                    placeholder="Precio *"
                    // type="number"
                    value={form.precio}
                    onChange={(e) => setForm({ ...form, precio: e.target.value })}
                />
                <input
                    className="productos-input"
                    placeholder="Descripcion"
                    value={form.descripcion}
                    onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                />
                <input
                    className="productos-input"
                    placeholder="Categoria"
                    value={form.categoria}
                    onChange={(e) => setForm({ ...form, categoria: e.target.value })}
                />
                <button className="productos-boton" onClick={guardarProducto}>
                    {editId ? 'Actualizar' : 'Agregar'} Producto
                </button>
            </div>

            {/* Tabla con la lista de productos */}
            <table className="productos-tabla">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th>Descripcion</th>
                        <th>Categoria</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {productos.map((p) => (
                        <tr key={p.id}>
                            <td>{p.nombre}</td>
                            <td>Bs. {p.precio}</td>
                            <td>{p.descripcion}</td>
                            <td>{p.categoria}</td>
                            <td>
                                <button className="btn-editar" onClick={() => editarProducto(p)}>Editar</button>
                                <button className="btn-eliminar" onClick={() => eliminarProducto(p.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Productos;