const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String },
  location: { type: String, required: true },
  category: { type: String, enum: ['conference', 'workshop', 'concert', 'sports', 'networking', 'other'], default: 'other' },
  price: { type: Number, required: true, default: 0 },
  capacity: { type: Number, required: true },
  ticketsSold: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', eventSchema);
