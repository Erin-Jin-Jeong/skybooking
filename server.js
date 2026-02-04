// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');

// const app = express();
// app.use(cors());
// app.use(express.json());

// mongoose.connect('mongodb://127.0.0.1:27017/QLBanVe')
//   .then(() => console.log('MongoDB connected'))
//   .catch(err => console.log(err));

// app.use('/api/flights', require('./routes/flightRoutes'));

// app.listen(5000, () => {
//   console.log('Server running at http://localhost:5000');
// });
// app.use("/api/bookings", require("./routes/bookingRoutes"));
// app.get("/api/flights/:id", async (req, res) => {
//   const flight = await Flight.findById(req.params.id);
//   if (!flight) return res.status(404).json({ message: "Not found" });
//   res.json(flight);
// });

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/QLBanVe")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.use("/api/flights", require("./routes/flightRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
