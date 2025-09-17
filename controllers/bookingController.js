const Booking = require("../models/Booking");
const Room = require("../models/Room");

// Get all bookings
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .populate("user", "username email")
      .populate({
        path: "room",
        populate: {
          path: "hotel",
          select: "name address",
        },
      });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user bookings
const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate({
        path: "room",
        populate: {
          path: "hotel",
          select: "name address",
        },
      });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single booking
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("user", "username email")
      .populate({
        path: "room",
        populate: {
          path: "hotel",
          select: "name address",
        },
      });

    if (booking) {
      res.json(booking);
    } else {
      res.status(404).json({ message: "Booking not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create booking
const createBooking = async (req, res) => {
  const { room, checkInDate, checkOutDate } = req.body;

  try {
    // Check if room exists and is available
    const roomExists = await Room.findById(room);
    if (!roomExists) {
      return res.status(404).json({ message: "Room not found" });
    }

    if (!roomExists.isAvailable) {
      return res.status(400).json({ message: "Room is not available" });
    }

    // Check for conflicting bookings
    const conflictingBooking = await Booking.findOne({
      room,
      status: { $in: ["pending", "confirmed"] },
      $or: [
        {
          checkInDate: { $lte: new Date(checkOutDate) },
          checkOutDate: { $gte: new Date(checkInDate) },
        },
      ],
    });

    if (conflictingBooking) {
      return res.status(400).json({ message: "Room is already booked for these dates" });
    }

    // Calculate total price
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * roomExists.pricePerNight;

    const booking = new Booking({
      user: req.user._id,
      room,
      checkInDate,
      checkOutDate,
      totalPrice,
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update booking status
const updateBookingStatus = async (req, res) => {
  const { status } = req.body;

  try {
    const booking = await Booking.findById(req.params.id);

    if (booking) {
      booking.status = status || booking.status;
      const updatedBooking = await booking.save();
      res.json(updatedBooking);
    } else {
      res.status(404).json({ message: "Booking not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel booking
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (booking) {
      booking.status = "cancelled";
      const updatedBooking = await booking.save();
      res.json(updatedBooking);
    } else {
      res.status(404).json({ message: "Booking not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getBookings,
  getUserBookings,
  getBookingById,
  createBooking,
  updateBookingStatus,
  cancelBooking,
};

