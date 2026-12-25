const express = require("express")
const router = express.Router();

const {home,SinglePRoduct,register,login} = require("../Controller/auth-controller")

router.route("/").get(home);
router.route("/products/:id").get(SinglePRoduct)
router.route("/register").post(register)
router.route("/login").post(login)

module.exports = router;