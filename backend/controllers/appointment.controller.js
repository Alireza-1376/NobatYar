const { validationResult } = require("express-validator");
const Appointment = require("../models/appointment");
const User = require("../models/auth");
const DoctorSchedule = require("../models/doctorSchedule");

const createAppointment = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: errors.array()[0].msg
            });
        }

        const { doctor, date, startTime, endTime, description } = req.body;

        const patient = req.user.id;

        if (!doctor || !date || !startTime || !endTime) {
            return res.status(400).json({
                message: "پزشک، تاریخ و ساعت نوبت الزامی است"
            });
        }

        const doctorUser = await User.findOne({
            _id: doctor,
            role: "doctor",
            cooperationStatus: "approved",
            isActive: true
        });

        if (!doctorUser) {
            return res.status(404).json({
                message: "پزشک مورد نظر پیدا نشد یا امکان دریافت نوبت ندارد"
            });
        }


        const selectedDate = new Date(date);

        if (isNaN(selectedDate.getTime())) {
            return res.status(400).json({
                message: "تاریخ وارد شده معتبر نیست"
            });
        }

        const startOfDay = new Date(Date.UTC(
            selectedDate.getUTCFullYear(),
            selectedDate.getUTCMonth(),
            selectedDate.getUTCDate()
        ));

        const endOfDay = new Date(startOfDay);
        endOfDay.setUTCDate(endOfDay.getUTCDate() + 1);

        const schedule = await DoctorSchedule.findOne({
            doctor,
            date: {
                $gte: startOfDay,
                $lt: endOfDay
            }
        });

        if (!schedule) {
            return res.status(400).json({
                message: "پزشک در این روز برنامه کاری ندارد"
            });
        }



        const appointmentStart = new Date(startTime).getTime();
        const appointmentEnd = new Date(endTime).getTime();

        if (appointmentStart >= appointmentEnd) {
            return res.status(400).json({
                message: "ساعت شروع باید قبل از ساعت پایان باشد"
            });
        }

        const appointmentDuration =
            (appointmentEnd - appointmentStart) / (1000 * 60);

        if (appointmentDuration !== schedule.appointmentDuration) {
            return res.status(400).json({
                message: "مدت زمان نوبت با مدت تعیین شده توسط پزشک مطابقت ندارد"
            });
        }


        const isAvailable = schedule.workingHours.some((hour) => {

            const workStart = new Date(hour.startTime).getTime();
            const workEnd = new Date(hour.endTime).getTime();

            return (
                appointmentStart >= workStart &&
                appointmentEnd <= workEnd
            );
        });

        if (!isAvailable) {
            return res.status(400).json({
                message: "ساعت انتخاب شده خارج از ساعت کاری پزشک است"
            });
        }

        const existingAppointment = await Appointment.findOne({
            doctor,
            date: {
                $gte: startOfDay,
                $lte: endOfDay
            },
            startTime: { $lt: endTime },
            endTime: { $gt: startTime },
            status: {
                $in: ["pending", "confirmed", "completed"]
            }
        });

        if (existingAppointment) {
            return res.status(409).json({
                message: "این ساعت برای این پزشک قبلاً رزرو شده است"
            });
        }

        const appointment = await Appointment.create({
            patient,
            doctor,
            date,
            startTime,
            endTime,
            description
        });

        return res.status(201).json({
            message: "نوبت با موفقیت ثبت شد",
            appointment
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "خطا در ثبت نوبت"
        });
    }
};

const getMyAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({
            patient: req.user.id
        })
            .populate("doctor", "firstName lastName")
            .sort({ date: 1, startTime: 1 });

        return res.status(200).json({
            appointments
        });

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "خطا در دریافت نوبت ها",
        });
    }
};

const deleteAppointment = async (req, res) => {
    try {
        const { id } = req.params;
        const appointment = await Appointment.findOne({
            _id: id,
            patient: req.user.id
        });

        if (!appointment) {
            return res.status(404).json({
                message: "نوبت پیدا نشد"
            });
        }

        await Appointment.findByIdAndDelete(id);

        return res.status(200).json({
            message: "نوبت با موفقیت حذف شد"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "خطا در حذف نوبت"
        });
    }
};

module.exports = {
    createAppointment,
    getMyAppointments,
    deleteAppointment
}
