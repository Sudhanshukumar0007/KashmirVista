const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  type: { type: String, enum: ['solo', 'group', 'honeymoon', 'family', 'corporate', 'weekend', 'adventure'], required: true },
  duration: { days: Number, nights: Number },
  price: { solo: Number, couple: Number, group: Number },
  maxGroupSize: { type: Number },
  destinations: [{ type: String }],
  inclusions: [{ type: String }],
  exclusions: [{ type: String }],
  itinerary: [{ day: Number, title: String, description: String, activities: [String] }],
  images: [{ url: String, publicId: String, isCover: Boolean }],
  rating: { type: Number, default: 0 },
  reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }],
  availableDates: [{ type: Date }],
  isActive: { type: Boolean, default: true },
  discount: { type: Number, default: 0, min: 0, max: 100 },
  tags: [{ type: String }]
}, { timestamps: true });

// Text index for search
packageSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Package', packageSchema);
