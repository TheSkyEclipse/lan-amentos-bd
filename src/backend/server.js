const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const pacienteRoutes = require("./routes/pacienteRoutes");
const consultaRoutes = require("./routes/consultaRoutes");
const enderecoRoutes = require("./routes/enderecoRoutes");
const loginRoutes = require("./routes/loginRoutes");
const lancamentoRoutes = require("./routes/lancamentoRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// servir frontend estático: src/frontend
app.use(express.static(path.join(__dirname, "../frontend")));

app.use("/paciente", pacienteRoutes);
app.use("/consulta", consultaRoutes);
app.use("/endereco", enderecoRoutes);
app.use("/login", loginRoutes);
app.use("/lancamentos", lancamentoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
