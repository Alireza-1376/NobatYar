const express = require("express");
const { body } = require("express-validator");
const appointmentRoute = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const appointmentController = require("../controllers/appointment.controller");

const appointmentValidator = [
    body("doctor")
        .notEmpty()
        .withMessage("شناسه پزشک الزامی است")
        .isMongoId()
        .withMessage("شناسه پزشک معتبر نیست"),

    body("date")
        .notEmpty()
        .withMessage("تاریخ نوبت الزامی است")
        .isISO8601()
        .withMessage("فرمت تاریخ معتبر نیست"),

    body("startTime")
        .notEmpty()
        .withMessage("ساعت شروع الزامی است")
        .isISO8601()
        .withMessage("فرمت ساعت شروع معتبر نیست"),

    body("endTime")
        .notEmpty()
        .withMessage("ساعت پایان الزامی است")
        .isISO8601()
        .withMessage("فرمت ساعت پایان معتبر نیست"),

    body("description")
        .optional()
        .isString()
        .withMessage("توضیحات باید متن باشد")
        .trim()
        .isLength({ max: 500 })
        .withMessage("توضیحات نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد")
];


appointmentRoute.post(
    "/add",
    authMiddleware,
    appointmentValidator,
    appointmentController.createAppointment
);

appointmentRoute.get(
    "/get",
    authMiddleware,
    appointmentController.getMyAppointments
);


appointmentRoute.delete(
    "/delete/:id",
    authMiddleware,
    appointmentController.deleteAppointment
);

module.exports = appointmentRoute;

