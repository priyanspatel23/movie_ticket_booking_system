const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: String,
  genre: String,
  language: String,
  duration: Number,
  rating: String,
  poster: String,
  status: { type: String, enum: ['now_showing', 'coming_soon'], default: 'now_showing' }
}, { timestamps: true });

module.exports = mongoose.model('Movie', movieSchema);
