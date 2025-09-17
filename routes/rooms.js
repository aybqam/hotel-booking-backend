const express = require("express");
const {
  getRooms,
  getRoomsByHotel,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
} = require("../controllers/roomController");
const { protect, hotelManager } = require("../middleware/auth");

const router = express.Router();

router.route("/").get(getRooms).post(protect, hotelManager, createRoom);
router.route("/hotel/:hotelId").get(getRoomsByHotel);
router
  .route("/:id")
  .get(getRoomById)
  .put(protect, hotelManager, updateRoom)
  .delete(protect, hotelManager, deleteRoom);

module.exports = router;

