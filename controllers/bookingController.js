const Booking = require("../models/Booking");

// CREATE BOOKING (with proper double booking prevention)
const createBooking = async (req, res) => {
    try {
        const { equipmentId, userName, date, startTime, endTime } = req.body;

        // Validate input
        if (!equipmentId || !userName || !date || !startTime || !endTime) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // 🔥 REAL DOUBLE BOOKING CHECK (IMPORTANT PART)
        const existingBooking = await Booking.findOne({
            equipmentId,
            date,
            $or: [
                {
                    startTime: { $lt: endTime },
                    endTime: { $gt: startTime }
                }
            ]
        });

        if (existingBooking) {
            return res.status(400).json({
                message: "Time slot already booked"
            });
        }

        // Create booking
        const booking = await Booking.create({
            equipmentId,
            userName,
            date,
            startTime,
            endTime
        });

        res.status(201).json({
    message: "Booking created successfully",
    booking
});

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getBookings = async (req, res) => {
    try {
        const data = await Booking.find().populate("equipmentId");
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteBooking = async (req, res) => {
    try {
        await Booking.findByIdAndDelete(req.params.id);

        res.json({
            message: "Booking deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updateBooking = async (req, res) => {
    try {
        const updated = await Booking.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(
            {
                    message: "Booking updated successfully",
                    updated
    });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createBooking,
    getBookings,
    deleteBooking,
    updateBooking
};