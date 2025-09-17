const Hotel = require("../models/Hotel");

// Get all hotels
const getHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find({}).populate("manager", "username email");
    res.json(hotels);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single hotel
const getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id).populate("manager", "username email");

    if (hotel) {
      res.json(hotel);
    } else {
      res.status(404).json({ message: "Hotel not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create hotel
const createHotel = async (req, res) => {
  const { name, address, description, rating, image_url } = req.body;

  try {
    const hotel = new Hotel({
      name,
      address,
      description,
      rating,
      image_url,
      manager: req.user._id,
    });

    const createdHotel = await hotel.save();
    res.status(201).json(createdHotel);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update hotel
const updateHotel = async (req, res) => {
  const { name, address, description, rating, image_url } = req.body;

  try {
    const hotel = await Hotel.findById(req.params.id);

    if (hotel) {
      hotel.name = name || hotel.name;
      hotel.address = address || hotel.address;
      hotel.description = description || hotel.description;
      hotel.rating = rating || hotel.rating;
      hotel.image_url = image_url || hotel.image_url;

      const updatedHotel = await hotel.save();
      res.json(updatedHotel);
    } else {
      res.status(404).json({ message: "Hotel not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete hotel
const deleteHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (hotel) {
      await hotel.deleteOne();
      res.json({ message: "Hotel removed" });
    } else {
      res.status(404).json({ message: "Hotel not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getHotels,
  getHotelById,
  createHotel,
  updateHotel,
  deleteHotel,
};

