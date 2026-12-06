const { validationResult } = require("express-validator");
const User = require("../models/auth");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");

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

const forgetPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: errors.array()[0].msg,
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user) {
            return res.status(400).json({
                message: "کاربری با این ایمیل وجود ندارد"
            });
        }

        if (
            user.resetPasswordCode &&
            user.resetPasswordExpires > Date.now() &&
            !user.resetPasswordVerified
        ) {
            return res.status(400).json({
                message: "کد تأیید قبلی هنوز معتبر است"
            });
        }

        const code = crypto.randomInt(100000, 1000000).toString();
        const hashedCode = await bcrypt.hash(code, 12);
        user.resetPasswordCode = hashedCode;
        user.resetPasswordExpires = new Date(
            Date.now() + 2 * 60 * 1000
        );
        user.resetPasswordVerified = false;
        await user.save();

        try {
            await sendEmail(normalizedEmail, code);
        } catch (emailError) {
            user.resetPasswordCode = null;
            user.resetPasswordExpires = null;
            user.resetPasswordVerified = false;
            await user.save();
            throw emailError;
        }
        return res.status(200).json({
            email: normalizedEmail,
            expires: user.resetPasswordExpires,
            message: "کد بازیابی به ایمیل شما ارسال شد"
        });

    } catch (error) {
        console.log("Forget Password Error:", error);
        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};

const verifyResetCode = async (req, res) => {
    try {
        const { email, code } = req.body;
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: errors.array()[0].msg,
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user || !user.resetPasswordCode) {
            return res.status(400).json({
                message: "کد تأیید نامعتبر است"
            });
        }

        if (
            !user.resetPasswordExpires ||
            user.resetPasswordExpires.getTime() < Date.now()
        ) {
            return res.status(400).json({
                message: "زمان اعتبار کد به پایان رسیده است"
            });
        }

        const isCorrect = await bcrypt.compare(
            String(code),
            user.resetPasswordCode
        );

        if (!isCorrect) {
            return res.status(400).json({
                message: "کد وارد شده اشتباه است"
            });
        }

        user.resetPasswordVerified = true;
        await user.save();

        return res.status(200).json({
            message: "کد وارد شده تایید شد"
        });

    } catch (error) {
        console.log("Verify Reset Code Error:", error);
        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};

const resetPassword = async (req, res) => {
    try {
        const { email, password } = req.body;
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: errors.array()[0].msg
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user) {
            return res.status(404).json({
                message: "کاربری با این ایمیل پیدا نشد"
            });
        }

        if (
            !user.resetPasswordVerified ||
            !user.resetPasswordExpires ||
            user.resetPasswordExpires < Date.now()
        ) {
            return res.status(400).json({
                message: "ابتدا باید کد تأیید معتبر وارد کنید"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        user.password = hashedPassword;
        user.resetPasswordVerified = false;
        user.resetPasswordCode = null;
        user.resetPasswordExpires = null;
        await user.save();

        return res.status(200).json({
            message: "رمز عبور با موفقیت تغییر کرد"
        });

    } catch (error) {
        console.error("Reset password error:", error);
        return res.status(500).json({
            message: "خطا در تغییر رمز عبور"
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
    forgetPassword,
    verifyResetCode,
    resetPassword,
    logout,
    completeDoctorProfile,
    getUser
};
