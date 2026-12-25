const express = require("express")
const { body } = require("express-validator")
const adminController = require("../controllers/admin.controller");
const authMiddleware = require("../middleware/auth.middleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const adminRoute = express.Router();

const specialtyValidator = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("نام تخصص الزامی است")
        .isLength({ min: 2, max: 100 })
        .withMessage("نام تخصص باید بین ۲ تا ۱۰۰ کاراکتر باشد"),

    body("description")
        .optional()
        .isString()
        .withMessage("توضیحات باید متن باشد")
        .trim()
        .isLength({ max: 500 })
        .withMessage("توضیحات نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد")
];

const updateUserValidation = [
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
        .normalizeEmail()
];

// Specialty

adminRoute.post(
    "/specialties",
    authMiddleware,
    adminMiddleware,
    specialtyValidator,
    adminController.createSpecialty
);

adminRoute.get(
    "/specialties",
    adminController.getAllSpecialties
);

adminRoute.get(
    "/specialty/:id",
    adminController.getSpecialtyById
);

adminRoute.put(
    "/specialties/:id",
    authMiddleware,
    adminMiddleware,
    specialtyValidator,
    adminController.updateSpecialty
);

adminRoute.delete(
    "/specialties/:id",
    authMiddleware,
    adminMiddleware,
    adminController.deleteSpecialty
);

// Doctors

adminRoute.get(
    "/doctors",
    authMiddleware,
    adminMiddleware,
    adminController.getAllDoctors
);

adminRoute.get(
    "/doctors/:id",
    authMiddleware,
    adminMiddleware,
    adminController.getDoctorById
);

adminRoute.put(
    "/doctors/:id/cooperation-status",
    authMiddleware,
    adminMiddleware,
    adminController.updateDoctorCooperationStatus
);

adminRoute.delete(
    "/doctors/:id",
    authMiddleware,
    adminMiddleware,
    adminController.deleteDoctor
);

// Users

adminRoute.get(
    "/users",
    authMiddleware,
    adminMiddleware,
    adminController.getAllUsers
);

adminRoute.get(
    "/users/:id",
    authMiddleware,
    adminMiddleware,
    adminController.getUserById
);

adminRoute.put(
    "/users/:id",
    authMiddleware,
    adminMiddleware,
    updateUserValidation,
    adminController.updateUser
);

adminRoute.delete(
    "/users/:id",
    authMiddleware,
    adminMiddleware,
    adminController.deleteUser
);

adminRoute.put(
    "/users/:id/status",
    authMiddleware,
    adminMiddleware,
    adminController.updateUserStatus
);

// Comments 

adminRoute.get("/comments", authMiddleware, adminMiddleware, adminController.getAllComments);
adminRoute.put("/comments/status/:id", authMiddleware, adminMiddleware, adminController.changeCommentStatus);
adminRoute.delete("/comments/delete/:id", authMiddleware, adminMiddleware, adminController.deleteComment);

module.exports = adminRoute;