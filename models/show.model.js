const mongoose = require('mongoose');

const showSchema = new mongoose.Schema({
  movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
  theater: { type: mongoose.Schema.Types.ObjectId, ref: 'Theater' },
  showDate: Date,
  showTime: String,
  price: Number,
  availableSeats: Number,
  bookedSeats: [String],
  status: { type: String, default: 'active' }
}, { timestamps: true });

module.exports = mongoose.model('Show', showSchema);
