const adminMiddleware = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            message: "ابتدا وارد حساب کاربری خود شوید"
        });
    }

    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "شما اجازه دسترسی به این بخش را ندارید"
        });
    }

    next();
};

module.exports = adminMiddleware;

