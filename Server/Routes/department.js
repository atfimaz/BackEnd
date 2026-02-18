let express = require("express");
const verifyUser = require("../middleWare/authMiddleWare");
const { addDepartment } = require("../Controller/departmentController");
let router = express.Router();

router.post("/add", verifyUser, addDepartment);

module.exports = router;
