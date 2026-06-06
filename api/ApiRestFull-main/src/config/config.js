import { Sequelize } from "sequelize";
import "dotenv/config";

const sequelize = new Sequelize(
  {
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    username: process.env.DB_USER,
    port: process.env.DB_PORT,
    logging: false, 
    native: false, 
    dialect: "postgres"
  }
);

try {
    await sequelize.authenticate();
    console.log("CONEXION EXTABLECIDA CON LA DB");
} catch (error) {
    console.error("ERROR INTERNO AL CONECTAR CON LA DB", error.message);
}

export default sequelize;