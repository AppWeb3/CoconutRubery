import { Sequelize } from 'sequelize';

// PUNTO 5 - Conexion a la base de datos con ORM (Sequelize)
export const sequelize = new Sequelize('coconutbakery', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false,
});