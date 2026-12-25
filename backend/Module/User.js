const mongoose = require("mongoose");

    const userSchema = new mongoose.Schema({
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            require: true,
            unique: true
        },
        password: {
            type: String,
            require: true
        }

        // if you send any intiger value the type is Number
    })

    const userRegister = mongoose.model("usersrgisters",userSchema);


module.exports = userRegister;
