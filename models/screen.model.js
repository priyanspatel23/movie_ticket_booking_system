const mongoose = require('mongoose');

const screenSchema = new mongoose.Schema({
  theater: { type: mongoose.Schema.Types.ObjectId, ref: 'Theater' },
  name: String,
  totalSeats: Number
});

module.exports = mongoose.model('Screen', screenSchema);
