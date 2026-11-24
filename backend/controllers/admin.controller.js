const { validationResult } = require("express-validator");
const Specialty = require("../models/specialties");
const User = require("../models/auth");

// Specialty

const createSpecialty = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: errors.array()[0].msg
            });
        }

        const { name, description } = req.body;

        const existingSpecialty = await Specialty.findOne({
            name: name.trim()
        });

        if (existingSpecialty) {
            return res.status(409).json({
                message: "این تخصص قبلاً ثبت شده است"
            });
        }

        const specialty = await Specialty.create({
            name: name.trim(),
            description: description?.trim() || ""
        });

        return res.status(201).json({
            message: "تخصص با موفقیت ایجاد شد",
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};

const getAllSpecialties = async (req, res) => {
    try {
        const specialties = await Specialty.find().sort({
            createdAt: -1
        });

        return res.status(200).json({
            message: "لیست تخصص‌ها با موفقیت دریافت شد",
            specialties
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};

const updateSpecialty = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: errors.array()[0].msg
            });
        }

        const { id } = req.params;
        const { name, description } = req.body;

        const specialty = await Specialty.findById(id);

        if (!specialty) {
            return res.status(404).json({
                message: "تخصص مورد نظر پیدا نشد"
            });
        }

        specialty.name = name.trim();
        specialty.description = description.trim();

        await specialty.save();

        return res.status(200).json({
            message: "تخصص با موفقیت ویرایش شد",
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};

const deleteSpecialty = async (req, res) => {
    try {
        const { id } = req.params;

        const specialty = await Specialty.findByIdAndDelete(id);

        if (!specialty) {
            return res.status(404).json({
                message: "تخصص مورد نظر پیدا نشد"
            });
        }

        return res.status(200).json({
            message: "تخصص با موفقیت حذف شد"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};


// Doctors

const getAllDoctors = async (req, res) => {
    try {
        const doctors = await User.find({
            $or: [
                { cooperationStatus: "pending" },
                { cooperationStatus: "approved" },
                { cooperationStatus: "rejected" }
            ]
        })
            .select("-password")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "لیست پزشکان با موفقیت دریافت شد",
            doctors
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};

const getDoctorById = async (req, res) => {
    try {
        const { id } = req.params;

        const doctor = await User.findOne({
            _id: id,
            cooperationStatus: {
                $in: [
                    "pending",
                    "approved",
                    "rejected",
                    "revoked"
                ]
            }
        }).select("-password");

        if (!doctor) {
            return res.status(404).json({
                message: "کاربر مورد نظر در لیست مدیریت پزشکان پیدا نشد"
            });
        }

        return res.status(200).json({
            message: "اطلاعات پزشک با موفقیت دریافت شد",
            doctor
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};

const updateDoctorCooperationStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { cooperationStatus, rejectionReason } = req.body;

        const validStatuses = [
            "approved",
            "rejected",
            "revoked"
        ];

        if (!validStatuses.includes(cooperationStatus)) {
            return res.status(400).json({
                message: "وضعیت همکاری معتبر نیست"
            });
        }

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "کاربر مورد نظر پیدا نشد"
            });
        }

        if (cooperationStatus === "approved") {
            user.role = "doctor";
            user.cooperationStatus = "approved";
            user.rejectionReason = null;
        }

        else if (cooperationStatus === "rejected") {
            if (!rejectionReason?.trim()) {
                return res.status(400).json({
                    message: "لطفاً دلیل رد درخواست را وارد کنید"
                });
            }

            user.role = "patient";
            user.cooperationStatus = "rejected";
            user.rejectionReason = rejectionReason.trim();
        }

        else if (cooperationStatus === "revoked") {
            user.role = "patient";
            user.cooperationStatus = "revoked";
            user.rejectionReason = null;
        }

        await user.save();

        return res.status(200).json({
            message: "وضعیت همکاری با موفقیت تغییر کرد",
            user: {
                _id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                role: user.role,
                cooperationStatus: user.cooperationStatus,
                rejectionReason: user.rejectionReason
            }
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};



module.exports = {
    createSpecialty,
    updateSpecialty,
    deleteSpecialty,
    getAllSpecialties,
    getAllDoctors,
    getDoctorById,
    updateDoctorCooperationStatus
};
