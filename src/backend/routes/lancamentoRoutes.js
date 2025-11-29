const express = require("express");
const router = express.Router();
const lancamentoController = require("../controllers/lancamentoController");

router.get("/", lancamentoController.getAllLancamentos);
router.get("/:id", lancamentoController.getLancamentoById);
router.post("/", lancamentoController.createLancamento);
router.put("/:id", lancamentoController.updateLancamento);
router.delete("/:id", lancamentoController.deleteLancamento);

module.exports = router;
