const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 50,
        },

        lastName: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 50,
        },

        phone: {
            type: String,
            required: "شماره موبایل الزامی است",
            unique: true,
            trim: true,
        },

        email: {
            type: String,
            trim: true,
        },

        password: {
            type: String,
            required: true,
            minlength: 8,
        },

        role: {
            type: String,
            enum: ["patient", "doctor", "admin"],
            default: "patient",
        },

        specialty: {
            type: String,
            trim: true,
            default: null,
        },

        medicalSystemCode: {
            type: String,
            trim: true,
            default: null,
        },

        clinicName: {
            type: String,
            trim: true,
            default: null,
        },

        clinicAddress: {
            type: String,
            trim: true,
            default: null,
        },

        city: {
            type: String,
            trim: true,
            default: null,
        },

        biography: {
            type: String,
            trim: true,
            maxlength: 1000,
            default: null,
        },

        // وضعیت درخواست همکاری پزشک
        cooperationStatus: {
            type: String,
            enum: [
                "not_requested",
                "pending",
                "approved",
                "rejected",
                "revoked"
            ],
            default: "not_requested",
        },

        rejectionReason: {
            type: String,
            trim: true,
            default: null,
        },

        isActive: {
            type: Boolean,
            default: true,
        },

        resetPasswordCode: {
            type: String,
            default: null,
        },

        resetPasswordExpires: {
            type: Date,
            default: null,
        },

        resetPasswordVerified: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

const User = mongoose.model("User", userSchema);

module.exports = User;
