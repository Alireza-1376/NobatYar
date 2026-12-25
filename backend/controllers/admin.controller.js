const { validationResult } = require("express-validator");
const Specialty = require("../models/specialties");
const User = require("../models/auth");
const Comment = require("../models/comment");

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

const getSpecialtyById = async (req, res) => {
    try {
        const { id } = req.params;
        const specialty = await Specialty.findById(id);

        if (!specialty) {
            return res.status(404).json({
                message: "تخصص مورد نظر پیدا نشد"
            });
        }

        return res.status(200).json({
            message: "اطلاعات تخصص با موفقیت دریافت شد",
            specialty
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
        const {
            page = 1,
            limit = 10,
            search,
            cooperationStatus,
            isActive,
            specialty,
            city,
            sort = "newest"
        } = req.query;

        const filter = {
            cooperationStatus: {
                $in: ["pending", "approved", "rejected", "revoked"]
            }
        };

        if (search) {
            filter.$or = [
                { firstName: { $regex: search, $options: "i" } },
                { lastName: { $regex: search, $options: "i" } },
                { phone: { $regex: search, $options: "i" } },
                { medicalSystemCode: { $regex: search, $options: "i" } }
            ];
        }

        if (cooperationStatus) {
            filter.cooperationStatus = cooperationStatus;
        }

        if (isActive !== undefined) {
            filter.isActive = isActive === "true";
        }

        if (specialty) {
            filter.specialty = { $regex: specialty, $options: "i" };
        }

        if (city) {
            filter.city = { $regex: city, $options: "i" };
        }

        const skip = (page - 1) * limit;

        const [doctors, totalDoctors] = await Promise.all([
            User.find(filter)
                .select("-password")
                .sort({ createdAt: sort === "oldest" ? 1 : -1 })
                .skip(skip)
                .limit(Number(limit)),

            User.countDocuments(filter)
        ]);

        return res.status(200).json({
            message: "لیست پزشکان با موفقیت دریافت شد",
            doctors,
            pagination: {
                totalDoctors,
                currentPage: Number(page),
                totalPages: Math.ceil(totalDoctors / limit),
                limit: Number(limit)
            }
        });

    } catch (error) {
        console.log(error);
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
            "pending",
            "approved",
            "rejected"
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

        if (cooperationStatus === "pending") {
            user.role = "patient";
            user.cooperationStatus = "not_requested";
            user.rejectionReason = null;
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

const deleteDoctor = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id)
        const doctor = await User.findOne({
            _id: id,
            cooperationStatus: {
                $in: [
                    "pending",
                    "approved",
                    "rejected"
                ]
            }
        });

        if (!doctor) {
            return res.status(404).json({
                message: "پزشک مورد نظر پیدا نشد"
            });
        }

        doctor.role = "patient"
        doctor.cooperationStatus = "not_requested"
        doctor.rejectionReason = null
        await doctor.save()

        return res.status(200).json({
            message: "درخواست پزشک با موفقیت حذف شد "
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};


// Users

const getAllUsers = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = 4;
        const skip = (page - 1) * limit;
        const search = req.query.search?.trim();
        const role = req.query.role;

        const filter = {};

        if (search) {
            filter.$or = [
                { firstName: { $regex: search, $options: "i" } },
                { lastName: { $regex: search, $options: "i" } },
                { phone: { $regex: search, $options: "i" } },
            ];
        }

        if (role && ["patient", "doctor", "admin"].includes(role)) {
            filter.role = role;
        } else if (role) {
            return res.status(400).json({
                message: "نقش کاربر معتبر نیست"
            });
        }

        const users = await User.find(filter)
            .select("-password")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);


        const totalUsers = await User.countDocuments(filter);

        return res.status(200).json({
            message: "لیست کاربران با موفقیت دریافت شد",
            users,
            pagination: {
                totalUsers,
                currentPage: page,
                totalPages: Math.ceil(totalUsers / limit),
                limit
            }
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};

const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "کاربر پیدا نشد"
            });
        }

        return res.status(200).json({
            message: "اطلاعات کاربر دریافت شد",
            user
        });

    } catch (error) {
        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};

const updateUser = async (req, res) => {
    try {

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: errors.array()[0].msg,
            });
        }

        const { id } = req.params;
        const { firstName, lastName, email, phone } = req.body;

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "کاربر مورد نظر پیدا نشد"
            });
        }

        const existingUser = await User.findOne({
            _id: { $ne: req.params.id },
            $or: [
                { email: req.body.email },
                { phone: req.body.phone },
            ],
        });

        if (existingUser) {
            if (existingUser.email === req.body.email) {
                return res.status(409).json({
                    success: false,
                    message: "این ایمیل قبلاً ثبت شده است.",
                });
            }

            if (existingUser.phone === req.body.phone) {
                return res.status(409).json({
                    success: false,
                    message: "این شماره تلفن قبلاً ثبت شده است.",
                });
            }
        }

        if (firstName !== undefined && firstName !== "") {
            user.firstName = firstName.trim();
        }

        if (lastName !== undefined && lastName !== "") {
            user.lastName = lastName.trim();
        }

        if (email !== undefined && email !== "") {
            user.email = email.trim();
        }

        if (phone !== undefined && phone !== "") {
            user.phone = phone.trim();
        }

        await user.save();

        return res.status(200).json({
            message: "اطلاعات کاربر با موفقیت ویرایش شد",
            user: {
                _id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                phone: user.phone
            }
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "کاربر مورد نظر پیدا نشد"
            });
        }

        if (user.role === "admin") {
            return res.status(403).json({
                message: "امکان حذف حساب کاربری ادمین وجود ندارد"
            });
        }

        await User.findByIdAndDelete(id);

        return res.status(200).json({
            message: "کاربر با موفقیت حذف شد"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};

const updateUserStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { isActive } = req.body;

        if (typeof isActive !== "boolean") {
            return res.status(400).json({
                message: "وضعیت کاربر معتبر نیست"
            });
        }

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "کاربر پیدا نشد"
            });
        }

        if (user.role === "admin") {
            return res.status(403).json({
                message: "امکان تغییر وضعیت حساب کاربری ادمین وجود ندارد"
            });
        }

        user.isActive = isActive;

        await user.save();

        return res.status(200).json({
            message: "وضعیت کاربر با موفقیت تغییر کرد",
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "خطای داخلی سرور"
        });
    }
};



// Comments

const getAllComments = async (req, res) => {
    try {

        const page = Number(req.query.page) || 1;
        const limit = 10;
        const skip = (page - 1) * limit;

        const comments = await Comment.find()
            .populate("user")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        if (!comments) {
            return res.status(404).json({
                message: "نظر ثبت نشده است"
            })
        }

        const totalComments = await Comment.countDocuments()

        return res.status(200).json({
            message: "لیست نظرات با موفقیت دریافت شد",
            comments,
            pagination: {
                totalComments,
                currentPage: page,
                totalPages: Math.ceil(totalComments / limit),
                limit
            }
        });


    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "خطای سرور"
        })
    }
}

const changeCommentStatus = async (req, res) => {
    try {
        const commentId = req.params.id;
        const comment = await Comment.findById(commentId);

        if (!comment) {
            res.status(404).json({
                message: "نظر یافت نشد"
            })
        }

        comment.isActive = !comment.isActive;
        await comment.save();

        res.status(200).json({
            message: "وضعیت با موفقیت تغییر یافت"
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "خطای سرور"
        })
    }
}

async function deleteComment(req, res) {
    try {
        const commentId = req.params.id;

        const comment = await Comment.findById(commentId);

        if (!comment) {
            return res.status(404).json({
                message: "نظر یافت نشد",
            });
        }

        await Comment.deleteOne({ _id: commentId });

        await Comment.deleteMany({
            parent: commentId,
        });

        return res.status(200).json({
            message: "نظر با موفقیت حذف شد",
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "خطایی از سمت سرور رخ داده است",
        });
    }
}

module.exports = {
    createSpecialty,
    updateSpecialty,
    deleteSpecialty,
    getAllSpecialties,
    getSpecialtyById,
    getAllDoctors,
    getDoctorById,
    updateDoctorCooperationStatus,
    deleteDoctor,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
    updateUserStatus,
    getAllComments,
    changeCommentStatus,
    deleteComment
};
