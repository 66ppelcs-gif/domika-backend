const express = require("express");
const cors = require("cors");
const { PORT } = require("./config");
const prisma = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Ruta para obtener casas
app.get("/casas", async (req, res) => {
  try {
    const casas = await prisma.casa.findMany();
    res.json(casas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener casas" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});