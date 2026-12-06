const express = require("express");
const { body } = require("express-validator");
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");

const authRoute = express.Router();

const registerValidation = [
    body("firstName")
        .trim()
        .notEmpty()
        .withMessage("نام الزامی است")
        .isLength({ min: 2, max: 50 })
        .withMessage("نام باید بین ۲ تا ۵۰ کاراکتر باشد"),

    body("lastName")
        .trim()
        .notEmpty()
        .withMessage("نام خانوادگی الزامی است")
        .isLength({ min: 2, max: 50 })
        .withMessage("نام خانوادگی باید بین ۲ تا ۵۰ کاراکتر باشد"),

    body("phone")
        .trim()
        .notEmpty()
        .withMessage("شماره موبایل الزامی است")
        .matches(/^09\d{9}$/)
        .withMessage("شماره موبایل باید ۱۱ رقم و با 09 شروع شود"),

    body("email")
        .optional({ checkFalsy: true })
        .trim()
        .isEmail()
        .withMessage("ایمیل معتبر نیست")
        .normalizeEmail(),

    body("password")
        .notEmpty()
        .withMessage("رمز عبور الزامی است")
        .isLength({ min: 8 })
        .withMessage("رمز عبور باید حداقل ۸ کاراکتر باشد"),

    body("confirmPassword")
        .notEmpty()
        .withMessage("تکرار رمز عبور الزامی است")
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error("رمز عبور و تکرار آن یکسان نیستند");
            }

            return true;
        }),
];

const loginValidation = [
    body("identifier")
        .trim()
        .notEmpty()
        .withMessage("شماره موبایل یا ایمیل الزامی است")
        .bail()
        .custom((value) => {
            const isPhone = /^09\d{9}$/.test(value);
            const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

            if (!isPhone && !isEmail) {
                throw new Error("شماره موبایل یا ایمیل معتبر نیست");
            }

            return true;
        }),

    body("password")
        .notEmpty()
        .withMessage("رمز عبور الزامی است")
        .bail()
        .isLength({ min: 8 })
        .withMessage("رمز عبور باید حداقل ۸ کاراکتر باشد"),
];

const forgetPasswordValidation = [
    body("email")
        .trim()
        .notEmpty()
        .withMessage("لطفا ایمیل خود را وارد کنید")
        .isEmail()
        .withMessage("ایمیل معتبر نیست")
        .normalizeEmail()
];

const verifyResetCodeValidation = [
    body("email")
        .trim()
        .notEmpty()
        .withMessage("لطفا ایمیل خود را وارد کنید")
        .isEmail()
        .withMessage("ایمیل معتبر نیست")
        .normalizeEmail(),

    body("code")
        .trim()
        .notEmpty()
        .withMessage("لطفا کد تأیید را وارد کنید")
        .isLength({ min: 6, max: 6 })
        .withMessage("کد تأیید باید ۶ رقم باشد")
        .isNumeric()
        .withMessage("کد تأیید باید فقط شامل اعداد باشد"),
];

const resetPasswordValidation = [
    body("email")
        .trim()
        .notEmpty()
        .withMessage("ایمیل الزامی است")
        .isEmail()
        .withMessage("ایمیل معتبر نیست")
        .normalizeEmail(),

    body("password")
        .notEmpty()
        .withMessage("رمز عبور الزامی است")
        .isLength({ min: 8 })
        .withMessage("رمز عبور باید حداقل ۸ کاراکتر باشد"),
    body("confirmPassword")
        .notEmpty()
        .withMessage("تکرار رمز عبور الزامی است")
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error("رمز عبور و تکرار آن یکسان نیستند");
            }

            return true;
        }),
];

const doctorValidation = [
    body("specialty")
        .notEmpty()
        .withMessage("تخصص پزشک الزامی است"),

    body("medicalSystemCode")
        .notEmpty()
        .withMessage("شماره نظام پزشکی الزامی است"),

    body("clinicName")
        .isString()
        .withMessage("نام مطب باید متن باشد")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("نام مطب یا کلینیک الزامی است"),

    body("clinicAddress")
        .isString()
        .withMessage("آدرس مطب باید متن باشد")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("آدرس مطب الزامی است"),

    body("city")
        .isString()
        .withMessage("نام شهر باید متن باشد")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("شهر الزامی است"),

    body("biography")
        .optional()
        .isString()
        .withMessage("بیوگرافی باید متن باشد")
        .bail()
        .trim()
        .isLength({ max: 1000 })
        .withMessage("بیوگرافی نباید بیشتر از ۱۰۰۰ کاراکتر باشد"),
];

authRoute.post("/register", registerValidation, authController.register);
authRoute.post("/login", loginValidation, authController.login);
authRoute.post("/forget-password", forgetPasswordValidation, authController.forgetPassword);
authRoute.post("/verify-code", verifyResetCodeValidation, authController.verifyResetCode);
authRoute.post("/reset-password", resetPasswordValidation, authController.resetPassword);
authRoute.post("/logout", authController.logout);
authRoute.post("/complete-profile", authMiddleware, doctorValidation, authController.completeDoctorProfile);
authRoute.get("/get-user", authMiddleware, authController.getUser);

module.exports = authRoute;