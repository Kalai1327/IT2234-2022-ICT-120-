const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    equipmentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Equipment",
        required: true
    },
    userName: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    startTime: {
    type: String,
    required: true
    },

    endTime: {
    type: String,
    required: true
    },
    status: {
        type: String,
        default: "Booked"
    }
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);