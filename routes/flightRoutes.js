// const express = require('express');
// const Flight = require('../models/Flight');
// const router = express.Router();

// router.get('/', async (req, res) => {
//   const flights = await Flight.find();
//   res.json(flights);
// });

// router.post('/', async (req, res) => {
//   const flight = new Flight(req.body);
//   await flight.save();
//   res.json(flight);
// });

// router.get("/:id", async (req, res) => {
//   const flight = await Flight.findById(req.params.id);
//   if (!flight) return res.status(404).json({ message: "Not found" });
//   res.json(flight);
// });

// router.put('/:id', async (req, res) => {
//   const flight = await Flight.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   res.json(flight);
// });

// router.delete('/:id', async (req, res) => {
//   await Flight.findByIdAndDelete(req.params.id);
//   res.json({ message: 'Deleted' });
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const Flight = require("../models/Flight");

// GET ALL
router.get("/", async (req, res) => {
  const flights = await Flight.find();
  res.json(flights);
});

// GET BY ID
router.get("/:id", async (req, res) => {
  const flight = await Flight.findById(req.params.id);
  if (!flight) return res.status(404).json({ message: "Not found" });
  res.json(flight);
});

// CREATE
router.post("/", async (req, res) => {
  const flight = new Flight(req.body);
  await flight.save();
  res.json({ message: "Flight created" });
});

// UPDATE
router.put("/:id", async (req, res) => {
  await Flight.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Flight updated" });
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Flight.findByIdAndDelete(req.params.id);
  res.json({ message: "Flight deleted" });
});

module.exports = router;
