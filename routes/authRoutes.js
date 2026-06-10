const express = require("express");
const { registerUser, loginUser } = require("../controllers/authController");

// 🚨 Use express.Router(), NEVER require("router")
const router = express.Router();

router.post("/login", loginUser);
router.post("/register", registerUser);

module.exports = router;