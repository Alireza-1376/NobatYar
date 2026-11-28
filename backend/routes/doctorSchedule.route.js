const express = require("express");
const { body } = require("express-validator");

const doctorScheduleRoute = express.Router();

const doctorScheduleController = require("../controllers/doctorSchedule.controller");

const authMiddleware = require("../middleware/auth.middleware");


const scheduleValidator = [
    body("dayOfWeek")
        .trim()
        .notEmpty()
        .withMessage("انتخاب روز هفته الزامی است")
        .isIn([
            "saturday",
            "sunday",
            "monday",
            "tuesday",
            "wednesday",
            "thursday",
            "friday"
        ])
        .withMessage("روز هفته معتبر نیست"),

    body("workingHours")
        .isArray({ min: 1 })
        .withMessage("حداقل یک بازه زمانی باید ثبت شود"),

    body("workingHours.*.startTime")
        .notEmpty()
        .withMessage("ساعت شروع الزامی است")
        .isISO8601()
        .withMessage("فرمت ساعت شروع باید ISO 8601 باشد"),

    body("workingHours.*.endTime")
        .notEmpty()
        .withMessage("ساعت پایان الزامی است")
        .isISO8601()
        .withMessage("فرمت ساعت پایان باید ISO 8601 باشد"),

    body("appointmentDuration")
        .optional()
        .isInt({ min: 5, max: 30 })
        .withMessage("مدت زمان هر نوبت باید بین ۵ تا ۳۰ دقیقه باشد")
];


doctorScheduleRoute.post("/schedule", authMiddleware, scheduleValidator, doctorScheduleController.createSchedule);

doctorScheduleRoute.get("/schedule", authMiddleware, doctorScheduleController.getMySchedule);

doctorScheduleRoute.put("/schedule/:id", authMiddleware, scheduleValidator, doctorScheduleController.updateSchedule);

doctorScheduleRoute.delete("/schedule/:id", authMiddleware, doctorScheduleController.deleteSchedule);

module.exports = doctorScheduleRoute;
