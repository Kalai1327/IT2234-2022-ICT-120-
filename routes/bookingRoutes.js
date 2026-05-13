const express = require("express");
const router = express.Router();

const {
    createBooking,
    getBookings,
    deleteBooking,
    updateBooking
} = require("../controllers/bookingController");

// CREATE
router.post("/", createBooking);
// GET ALL
router.get("/", getBookings);
router.delete("/:id", deleteBooking);
router.put("/:id", updateBooking);

module.exports = router;