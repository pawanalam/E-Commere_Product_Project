const Product = require("../Module/Product");

const admineLogin = async(req, res) => {

    try {
        const { email, password } = req.body;

        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            return res.status(200).json({
                message: "Admin login successful"
            });
        } else {
            return res.status(401).json({
                message: "Invalid admin credentials"
            });
        }
    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

}

const Dashboard = async(req, res) => {
    try {

        const products = await Product.find({})
        if (!products) {
            return res.status(404).json({
                message: "No products found"
            });
        }
        res.status(200).json({
            message: "Products found",
            products: products
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

module.exports = { admineLogin, Dashboard }