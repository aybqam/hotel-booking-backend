const express = require("express");
const {
  getBookings,
  getUserBookings,
  getBookingById,
  createBooking,
  updateBookingStatus,
  cancelBooking,
} = require("../controllers/bookingController");
const { protect, admin } = require("../middleware/auth");

const router = express.Router();

router.route("/").get(protect, admin, getBookings).post(protect, createBooking);
router.route("/my-bookings").get(protect, getUserBookings);
router
  .route("/:id")
  .get(protect, getBookingById)
  .put(protect, admin, updateBookingStatus);
router.route("/:id/cancel").put(protect, cancelBooking);

module.exports = router;

