const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    flightCode: String,
    airline: String,
    route: String,
    departureTime: String,
    price: Number,

    name: String,
    email: String,
    phone: String,
    adults: Number,
    children: Number,

    status: {
      type: String,
      default: "Pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
