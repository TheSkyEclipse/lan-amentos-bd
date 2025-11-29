const express = require("express");
const router = express.Router();
const loginController = require("../controllers/loginController");

router.get("/", loginController.getAllLogins);
router.post("/", loginController.createLogin);
router.post("/auth", loginController.authLogin);

module.exports = router;
