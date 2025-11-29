const express = require("express");
const router = express.Router();
const consultaController = require("../controllers/consultaController");

router.get("/", consultaController.getAllConsultas);
router.post("/", consultaController.createConsulta);

module.exports = router;
