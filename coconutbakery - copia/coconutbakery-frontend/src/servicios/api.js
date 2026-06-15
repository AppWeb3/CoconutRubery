// Importamos axios para hacer peticiones al backend
import axios from 'axios';

// Creamos una instancia de axios con la URL base del backend
// Asi no tenemos que escribir la URL completa cada vez
// Por ejemplo: en vez de 'http://localhost:3001/tienda/productos'
// solo escribimos '/productos'
const api = axios.create({
    baseURL: 'http://localhost:3001/tienda', // URL base del backend
});

// Exportamos para usarlo en todas las paginas
export default api;