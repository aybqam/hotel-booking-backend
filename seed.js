require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Hotel = require('./models/Hotel');
const Room = require('./models/Room');

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Hotel.deleteMany({});
    await Room.deleteMany({});

    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      username: 'admin',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin'
    });

    // Create hotel manager
    const hotelManager = await User.create({
      username: 'manager',
      email: 'manager@example.com',
      password: 'manager123',
      role: 'hotel_manager'
    });

    // Create customer
    const customer = await User.create({
      username: 'customer',
      email: 'customer@example.com',
      password: 'customer123',
      role: 'customer'
    });

    console.log('Created users');

    // Create hotels
    const hotel1 = await Hotel.create({
      name: 'فندق الريتز كارلتون',
      address: 'الرياض، المملكة العربية السعودية',
      description: 'فندق فاخر في قلب الرياض مع خدمات متميزة ومرافق عالمية المستوى',
      rating: 4.8,
      image_url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      manager: hotelManager._id
    });

    const hotel2 = await Hotel.create({
      name: 'فندق هيلتون الرياض',
      address: 'شارع الملك فهد، الرياض',
      description: 'فندق عصري مع إطلالات رائعة على المدينة ومرافق ترفيهية متنوعة',
      rating: 4.5,
      image_url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
      manager: hotelManager._id
    });

    const hotel3 = await Hotel.create({
      name: 'فندق شيراتون الدمام',
      address: 'الدمام، المنطقة الشرقية',
      description: 'فندق على شاطئ الخليج العربي مع مرافق شاطئية وخدمات متميزة',
      rating: 4.3,
      image_url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      manager: hotelManager._id
    });

    console.log('Created hotels');

    // Create rooms for hotel1
    await Room.create([
      {
        hotel: hotel1._id,
        roomNumber: '101',
        roomType: 'single',
        pricePerNight: 500,
        capacity: 1,
        amenities: ['wifi', 'tv', 'minibar', 'ac'],
        isAvailable: true
      },
      {
        hotel: hotel1._id,
        roomNumber: '102',
        roomType: 'double',
        pricePerNight: 750,
        capacity: 2,
        amenities: ['wifi', 'tv', 'minibar', 'ac', 'balcony'],
        isAvailable: true
      },
      {
        hotel: hotel1._id,
        roomNumber: '201',
        roomType: 'suite',
        pricePerNight: 1200,
        capacity: 4,
        amenities: ['wifi', 'tv', 'minibar', 'ac', 'balcony', 'jacuzzi'],
        isAvailable: true
      }
    ]);

    // Create rooms for hotel2
    await Room.create([
      {
        hotel: hotel2._id,
        roomNumber: '101',
        roomType: 'single',
        pricePerNight: 400,
        capacity: 1,
        amenities: ['wifi', 'tv', 'ac'],
        isAvailable: true
      },
      {
        hotel: hotel2._id,
        roomNumber: '102',
        roomType: 'double',
        pricePerNight: 600,
        capacity: 2,
        amenities: ['wifi', 'tv', 'ac', 'minibar'],
        isAvailable: true
      },
      {
        hotel: hotel2._id,
        roomNumber: '201',
        roomType: 'suite',
        pricePerNight: 900,
        capacity: 3,
        amenities: ['wifi', 'tv', 'ac', 'minibar', 'balcony'],
        isAvailable: true
      }
    ]);

    // Create rooms for hotel3
    await Room.create([
      {
        hotel: hotel3._id,
        roomNumber: '101',
        roomType: 'single',
        pricePerNight: 350,
        capacity: 1,
        amenities: ['wifi', 'tv', 'ac'],
        isAvailable: true
      },
      {
        hotel: hotel3._id,
        roomNumber: '102',
        roomType: 'double',
        pricePerNight: 550,
        capacity: 2,
        amenities: ['wifi', 'tv', 'ac', 'sea_view'],
        isAvailable: true
      },
      {
        hotel: hotel3._id,
        roomNumber: '201',
        roomType: 'suite',
        pricePerNight: 800,
        capacity: 4,
        amenities: ['wifi', 'tv', 'ac', 'sea_view', 'balcony'],
        isAvailable: true
      }
    ]);

    console.log('Created rooms');
    console.log('Seed data created successfully!');
    console.log('Login credentials:');
    console.log('Admin: admin@example.com / admin123');
    console.log('Hotel Manager: manager@example.com / manager123');
    console.log('Customer: customer@example.com / customer123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();

