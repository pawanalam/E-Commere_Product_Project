const jwt = require("jsonwebtoken");
const Product = require("../Module/Product");
const Users = require("../Module/User");
const bcrypt = require("bcrypt");

// "/"
const home = async (req, res) => {

    try {

        const product = await Product.find({});

        // find not provide error- It returns an empty array [].
        if (product.length === 0) {
            return res.status(404).json({
                message: "Products not found"
            });
        }

        res.status(200).json({
            message: "Users fetched successfully",
            products: product
        });


    } catch (error) {

        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });

    }
}

// "/product/:id"
const SinglePRoduct = async (req, res) => {

    try {
        const id = req.params.id;

        const findSingleUser = await Product.findById(id);

        if (!findSingleUser) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product fetched successfully",
            Products: findSingleUser
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }

}

// register 
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const findSingleUser = await Users.findOne({ email })

        if (findSingleUser) {
            return res.status(409).json({
                message: "This email already registered"
            })
        }

        const salRount = 10;
        const hashPassword = await bcrypt.hash(password, salRount);

        // const data = Users({name:name, email:email, password:password});//  you can do like that also
        const data = new Users(
            {
                name,
                email,
                password: hashPassword
            }
        );

        await data.save()

        res.status(200).json({
            message: "Registration successful"
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }

}

// "/login "
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await Users.findOne({ email });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Generate JWT Token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // Send token to frontend
        return res.status(200).json({
            message: "Login successful",
            token: token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

// user profile 

const getUserProfile = async (req, res) => {
    try {
        const user = await Users.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User details fetched successfully",
            user
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


module.exports = { home, SinglePRoduct, register, login ,getUserProfile};