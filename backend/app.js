const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const authRoute = require("./routes/auth.route");

dotenv.config()

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/auth", authRoute);

mongoose.connect("mongodb://127.0.0.1:27017/NobatYar").then(() => {
    app.listen(8080, () => {
        console.log("Listening on port 8080");
    })
}).catch((err) => {
    console.log(err);
})
