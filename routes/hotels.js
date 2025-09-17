const express = require("express");
const {
  getHotels,
  getHotelById,
  createHotel,
  updateHotel,
  deleteHotel,
} = require("../controllers/hotelController");
const { protect, hotelManager } = require("../middleware/auth");

const router = express.Router();

router.route("/").get(getHotels).post(protect, hotelManager, createHotel);
router
  .route("/:id")
  .get(getHotelById)
  .put(protect, hotelManager, updateHotel)
  .delete(protect, hotelManager, deleteHotel);

module.exports = router;

