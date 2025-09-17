const Room = require("../models/Room");

// Get all rooms
const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find({}).populate("hotel", "name address");
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get rooms by hotel
const getRoomsByHotel = async (req, res) => {
  try {
    const rooms = await Room.find({ hotel: req.params.hotelId }).populate("hotel", "name address");
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single room
const getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id).populate("hotel", "name address");

    if (room) {
      res.json(room);
    } else {
      res.status(404).json({ message: "Room not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create room
const createRoom = async (req, res) => {
  const { hotel, roomNumber, roomType, pricePerNight, capacity, amenities } = req.body;

  try {
    const room = new Room({
      hotel,
      roomNumber,
      roomType,
      pricePerNight,
      capacity,
      amenities,
    });

    const createdRoom = await room.save();
    res.status(201).json(createdRoom);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update room
const updateRoom = async (req, res) => {
  const { roomNumber, roomType, pricePerNight, capacity, amenities, isAvailable } = req.body;

  try {
    const room = await Room.findById(req.params.id);

    if (room) {
      room.roomNumber = roomNumber || room.roomNumber;
      room.roomType = roomType || room.roomType;
      room.pricePerNight = pricePerNight || room.pricePerNight;
      room.capacity = capacity || room.capacity;
      room.amenities = amenities || room.amenities;
      room.isAvailable = isAvailable !== undefined ? isAvailable : room.isAvailable;

      const updatedRoom = await room.save();
      res.json(updatedRoom);
    } else {
      res.status(404).json({ message: "Room not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete room
const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (room) {
      await room.deleteOne();
      res.json({ message: "Room removed" });
    } else {
      res.status(404).json({ message: "Room not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getRooms,
  getRoomsByHotel,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
};

