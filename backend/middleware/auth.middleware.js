const jwt = require("jsonwebtoken");
const User = require("../models/auth");

const authMiddleware =async (req, res, next) => {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: "لطفا ابتدا وارد حساب کاربری شوید",
            });
        }

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({
                message: "تنظیمات احراز هویت سرور انجام نشده است",
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        if (!decoded.userId) {
            return res.status(401).json({
                message: "توکن نامعتبر است",
            });
        }

        const user = await User.findById(decoded.userId)
            .select("-password");

        if (!user) {
            return res.status(401).json({
                message: "حساب کاربری مورد نظر پیدا نشد",
            });
        }

        if (!user.isActive) {
            return res.status(403).json({
                message: "حساب کاربری شما غیرفعال شده است",
            });
        }
        
        req.user = user;

        next();

    } catch (error) {
        console.log(error)
        return res.status(401).json({
            message: "توکن نامعتبر یا منقضی شده است",
        });
    }
};

module.exports = authMiddleware;