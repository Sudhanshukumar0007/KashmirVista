const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  package: { type: mongoose.Schema.Types.ObjectId, ref: 'Package', required: true },
  travelDate: { type: Date, required: true },
  travellers: { adults: Number, children: Number, infants: Number },
  travellerType: { type: String, enum: ['solo', 'couple', 'group'] },
  totalPrice: { type: Number, required: true },
  payment: {
    id: String,
    orderId: String,
    status: { type: String, default: 'pending' },
    method: String,
    paidAt: Date,
    refundId: String
  },
  status: { type: String, enum: ['pending', 'confirmed', 'cancelled', 'completed'], default: 'pending' },
  specialRequests: String,
  contactInfo: { name: String, email: String, phone: String }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
