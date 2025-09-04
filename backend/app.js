const express = require("express");
const cors = require("cors");
const app = express();
const usuariosRoutes = require("./routes/usuarios");
const reservasRoutes = require("./routes/reservas");

app.use(cors());
app.use(express.json());

app.use("/api/usuarios", usuariosRoutes);
app.use("/api/reservas", reservasRoutes);

app.listen(3000, () => {
  console.log("Servidor backend en http://localhost:3000");
});