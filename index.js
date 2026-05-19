const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({ message: "Backend funcionando ✅" });
});

// Ruta para Make
app.get("/data", (req, res) => {
  res.json([
    { id: 1, name: "Ejemplo 1" },
    { id: 2, name: "Ejemplo 2" }
  ]);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Servidor activo en http://localhost:3000");
});