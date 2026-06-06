import express from "express"
import morgan from 'morgan';
import sequelize from './src/config/config.js';
import router from "./src/routes/usuario.router.js";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(morgan("dev"));
app.use(router);

// Conectamos a la base de datos y arrancamos el servidor
async function main() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log("TABLA SINCRONIZADAS CON postrges");

    app.listen(PORT, () => {
      console.log(`Servidor funcionando en: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Error al iniciar el servidor de express, o establexer la conexion con la db, o sincronizar las db");
  }
}

main();