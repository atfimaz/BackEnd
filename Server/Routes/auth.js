let express = require("express");
const { login, verify } = require("../Controller/authController");
const verifyUser = require("../middleWare/authMiddleWare");

let router = express.Router();
router.post("/login", login);
router.get("/verify", verifyUser, verify);

module.exports = router;
