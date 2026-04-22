const Booking = require('../models/Booking');

const createBooking = async (req, res) => {
  try {
    const { packageId, travelDate, travellers, travellerType, specialRequests, contactInfo, totalPrice } = req.body;
    
    const booking = await Booking.create({
      user: req.user._id,
      package: packageId,
      travelDate,
      travellers,
      travellerType,
      totalPrice,
      specialRequests,
      contactInfo
    });
    
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('package');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('package user');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getMyBookings, getBookingById };
