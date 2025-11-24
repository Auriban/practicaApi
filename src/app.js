const express = require('express');
require('dotenv').config();
const serviciosRoutes = require("./src/routes/servicios.routes");

const {connection} = require("./configs/dbConnect")

const app = express()
const port=process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/v1/servicios", serviciosRoutes);

//BBDD
app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
  connection();
});