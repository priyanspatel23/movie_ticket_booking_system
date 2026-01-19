const mongoose = require('mongoose');

const theaterSchema = new mongoose.Schema({
  name: String,
  location: String,
  totalSeats: Number,
  status: { type: String, default: 'active' }
}, { timestamps: true });

module.exports = mongoose.model('Theater', theaterSchema);
