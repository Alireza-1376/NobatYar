const mongoose = require("mongoose");

const specialtySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            unique: true
        },
        description: {
            type: String,
            default: ""
        },
    },
    {
        timestamps: true
    }
);

const Specialty = mongoose.model("Specialty", specialtySchema);

module.exports = Specialty;
