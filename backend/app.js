const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const authRoute = require("./routes/auth.route");
const adminRoute = require("./routes/admin.route");
const doctorScheduleRoute = require("./routes/doctorSchedule.route");
const appointmentRoute = require("./routes/appointment.route");
const commentRoute = require("./routes/comment.route");

dotenv.config()

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173")
    res.setHeader("Access-Control-Allow-Credentials", "true")
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE")
    res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization")
    next()
})

app.use("/auth", authRoute);
app.use("/admin", adminRoute);
app.use("/doctors", doctorScheduleRoute);
app.use("/appointment", appointmentRoute);
app.use("/comments", commentRoute);

mongoose.connect("mongodb://127.0.0.1:27017/NobatYar").then(() => {
    app.listen(8080, () => {
        console.log("Listening on port 8080");
    })
}).catch((err) => {
    console.log(err);
})
