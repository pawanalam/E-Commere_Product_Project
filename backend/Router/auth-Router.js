const express = require("express")
const router = express.Router();

const {home,SinglePRoduct,register,login,getUserProfile,} = require("../Controller/auth-controller")
const authMiddleware = require("../Middelware/authMiddleware");

router.route("/").get(home);
router.route("/products/:id").get(SinglePRoduct)
router.route("/register").post(register)
router.route("/login").post(login)
router.route("/profile").get( authMiddleware, getUserProfile);

// admine 
const {admineLogin,Dashboard,AddProduct,UpdateProduct,DeleteProduct} = require("../Controller/auth-admine");
router.route("/adminelogin").post(admineLogin);
router.route("/dashboard").get(Dashboard);
router.route("/addproduct").post(AddProduct);
router.route("/edituser/:id").put(UpdateProduct);
router.route("/deleteproduct/:id").delete(DeleteProduct);


module.exports = router;