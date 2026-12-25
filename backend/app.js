const express = require("express");
const cors = require("cors")
require("dotenv").config();

const app = express();

const router = require("./Router/auth-Router");
const mongoDb = require("./Database/db");

app.use(express.json());
app.use(cors());

app.use("/api", router);

mongoDb();
app.listen(process.env.PORT, () => {
    console.log("serve is run on port ",process.env.PORT);

})

