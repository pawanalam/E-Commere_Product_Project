const express = require("express")
const router = express.Router();

const {home,SinglePRoduct,register,login,getUserProfile,} = require("../Controller/auth-controller")
const authMiddleware = require("../Middelware/authMiddleware");

router.route("/").get(home);
router.route("/products/:id").get(SinglePRoduct)
router.route("/register").post(register)
router.route("/login").post(login)
router.route("/profile").get( authMiddleware, getUserProfile);

module.exports = router;