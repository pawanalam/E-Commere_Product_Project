const Product = require("../Module/Product");

// Seller authenticate 
const admineLogin = async (req, res) => {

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

// Dashboard
const Dashboard = async (req, res) => {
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

// Addproduct 
const AddProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            category,
            brand,
            image,
            stock,
            rating
        } = req.body;

        const newProduct = new Product({
            name,
            description,
            price,
            category,
            brand,
            image,
            stock,
            rating
        });

        if (!name || !description || !price || !category || !brand || !image || !stock || !rating) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const savedProduct = await newProduct.save();

        if (!savedProduct) {
            return res.status(400).json({
                message: "Product not created"
            });
        }

        res.status(201).json({
            message: "Product added successfully",
            product: savedProduct
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

// upadte product
const UpdateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        const { name, description, price, category, brand, image, stock, rating } = req.body;

        const user = await Product.updateOne(
            { _id: id }, {
            $set: {
                name: name,
                description: description,
                price: price,
                category: category,
                brand: brand,
                image: image,
                stock: stock,
                rating: rating
            }
        })

        if (user.matchedCount === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.status(200).json({
            message: "Product updated successfully",
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

// delete product
const DeleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.status(200).json({
            message: "Product deleted successfully"
        });
    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
}

module.exports = { admineLogin, Dashboard, AddProduct, UpdateProduct, DeleteProduct }