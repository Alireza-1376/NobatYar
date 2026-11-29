
const mongoose = require("mongoose");

const doctorScheduleSchema = new mongoose.Schema(
    {
        doctor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        date: {
            type: Date,
            required: true
        },

        workingHours: [
            {
                startTime: {
                    type: String,
                    required: true
                },

                endTime: {
                    type: String,
                    required: true
                }
            }
        ],

        appointmentDuration: {
            type: Number,
            default: 30
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

const DoctorSchedule = mongoose.model("DoctorSchedule", doctorScheduleSchema);

module.exports = DoctorSchedule;
