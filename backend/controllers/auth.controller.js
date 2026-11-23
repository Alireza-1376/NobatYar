const { validationResult } = require("express-validator");
const User = require("../models/users");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: errors.array()[0].msg,
            });
        }

        const { firstName, lastName, phone, email, password } = req.body;

        const normalizedPhone = phone.trim();
        const normalizedEmail = email?.trim().toLowerCase() || undefined;

        const existingPhone = await User.findOne({
            phone: normalizedPhone,
        });

        if (existingPhone) {
            return res.status(409).json({
                message: "این شماره موبایل قبلاً ثبت شده است",
            });
        }

        if (normalizedEmail) {
            const existingEmail = await User.findOne({
                email: normalizedEmail,
            });

            if (existingEmail) {
                return res.status(409).json({
                    message: "این ایمیل قبلاً ثبت شده است",
                });
            }
        }
        console.log(normalizedEmail)
        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            firstName,
            lastName,
            phone: normalizedPhone,
            email: normalizedEmail || null,
            password: hashedPassword,
        });

        await user.save();

        return res.status(201).json({
            message: "ثبت‌ نام با موفقیت انجام شد",
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "خطای داخلی سرور",
        });
    }
};

const login = async (req, res) => {
    try {

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: errors.array()[0].msg,
            });
        }

        const { identifier, password } = req.body;

        let user;

        if (identifier.includes("@")) {
            user = await User.findOne({
                email: identifier.toLowerCase(),
            });
        } else {
            user = await User.findOne({
                phone: identifier,
            });
        }

        if (!user) {
            return res.status(401).json({
                message: "کاربر با این شماره موبایل یا ایمیل وجود ندارد",
            });
        }

        if (!user.isActive) {
            return res.status(403).json({
                message: "حساب کاربری شما غیرفعال است",
            });
        }

        // مقایسه رمز واردشده با رمز هش‌شده در دیتابیس
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "شماره موبایل، ایمیل یا رمز عبور اشتباه است",
            });
        }

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({
                message: "تنظیمات احراز هویت سرور انجام نشده است",
            });
        }

        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/",
        });

        return res.status(200).json({
            message: "ورود با موفقیت انجام شد",
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                phone: user.phone,
                email: user.email,
                role: user.role,
            },
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "خطای داخلی سرور",
        });
    }
};

const logout = (req, res) => {
    try {

        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        });

        return res.status(200).json({
            message: "با موفقیت از حساب کاربری خارج شدید",
        });

    } catch (error) {
        console.log("Logout Error:", error);
        return res.status(500).json({
            success: false,
            message: "خطا در خروج از حساب کاربری",
        });
    }
};

const completeDoctorProfile = async (req, res) => {
    try {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: errors.array()[0].msg,
            });
        }

        const {
            specialty,
            medicalSystemCode,
            clinicName,
            clinicAddress,
            city,
            biography,
        } = req.body;

        const user = await User.findById(req.user.userId);

        if (!user) {
            return res.status(404).json({
                message: "کاربر پیدا نشد",
            });
        }

        if (
            user.cooperationStatus === "pending" ||
            user.cooperationStatus === "approved"
        ) {
            return res.status(400).json({
                message: "درخواست همکاری شما قبلا ثبت شده است",
            });
        }

        user.specialty = specialty;
        user.medicalSystemCode = medicalSystemCode;
        user.clinicName = clinicName;
        user.clinicAddress = clinicAddress;
        user.city = city;
        user.biography = biography;

        user.cooperationStatus = "pending";

        await user.save();

        return res.status(200).json({
            message: "اطلاعات پزشک با موفقیت ثبت شد و منتظر تایید ادمین است",
        });

    } catch (error) {
        console.log("Complete Doctor Profile Error:", error);
        return res.status(500).json({
            message: "خطای داخلی سرور",
        });
    }
};

const getUser = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "کاربر پیدا نشد",
            });
        }

        return res.status(200).json({
            message: "اطلاعات کاربر با موفقیت دریافت شد",
            user,
        });

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "خطای داخلی سرور",
        });
    }
};



module.exports = {
    register,
    login,
    logout,
    completeDoctorProfile,
    getUser
};
