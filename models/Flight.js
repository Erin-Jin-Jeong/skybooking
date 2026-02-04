const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
  flightCode: String,
  airline: String,
  route: String,
  departureTime: String,
  price: Number,
  logo: String,
  isAvailable: Boolean
});

module.exports = mongoose.model('Flight', flightSchema);
