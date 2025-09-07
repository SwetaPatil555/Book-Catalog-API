const express = require("express");
const { registerUser, loginUser } = require("../controllers/userControllers");
const authUser = require("../middleware/userAuthMiddleware");

const router = express.Router();

router.post("/register", registerUser); 
router.post("/login", loginUser);       

module.exports = router;
