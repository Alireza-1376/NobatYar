const DoctorSchedule = require("../models/doctorSchedule");
const { validationResult } = require("express-validator");

const createSchedule = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: errors.array()[0].msg
            });
        }
        const { dayOfWeek, workingHours, appointmentDuration } = req.body;

        const existingSchedule = await DoctorSchedule.findOne({
            doctor: req.user._id,
            dayOfWeek
        });

        if (existingSchedule) {
            return res.status(400).json({
                message: "برای این روز قبلاً برنامه کاری ثبت شده است"
            });
        }

        const schedule = await DoctorSchedule.create({
            doctor: req.user._id,
            dayOfWeek,
            workingHours,
            appointmentDuration
        });

        res.status(201).json({
            message: "برنامه کاری با موفقیت ثبت شد",
            schedule
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "خطا در ثبت برنامه کاری",
        });
    }
};

const getMySchedule = async (req, res) => {
    try {
        const schedules = await DoctorSchedule.find({
            doctor: req.user._id
        }).sort({ createdAt: 1 });

        res.status(200).json({
            schedules
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "خطا در دریافت برنامه کاری",
        });
    }
};

const updateSchedule = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: errors.array()[0].msg
            });
        }

        const { dayOfWeek, workingHours, appointmentDuration } = req.body;

        const existingSchedule = await DoctorSchedule.findOne({
            doctor: req.user._id,
            dayOfWeek,
            _id: { $ne: req.params.id }
        });

        if (existingSchedule) {
            return res.status(400).json({
                message: "برای این روز قبلاً برنامه کاری ثبت شده است"
            });
        }

        const schedule = await DoctorSchedule.findOneAndUpdate(
            {
                _id: req.params.id,
                doctor: req.user._id
            },
            {
                dayOfWeek,
                workingHours,
                appointmentDuration
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!schedule) {
            return res.status(404).json({
                message: "برنامه کاری پیدا نشد"
            });
        }

        res.status(200).json({
            message: "برنامه کاری با موفقیت ویرایش شد",
            schedule
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "خطا در ویرایش برنامه کاری"
        });
    }
};


const deleteSchedule = async (req, res) => {
    try {
        const schedule = await DoctorSchedule.findOneAndDelete({
            _id: req.params.id,
            doctor: req.user._id
        });

        if (!schedule) {
            return res.status(404).json({
                message: "برنامه کاری پیدا نشد"
            });
        }

        res.status(200).json({
            message: "برنامه کاری با موفقیت حذف شد"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "خطا در حذف برنامه کاری",
        });
    }
};

module.exports = {
    createSchedule,
    getMySchedule,
    updateSchedule,
    deleteSchedule
};
