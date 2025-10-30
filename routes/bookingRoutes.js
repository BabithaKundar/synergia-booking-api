const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// ✅ Search booking by email (must come before '/:id')
router.get('/search', async (req, res) => {
  const { email } = req.query;
  if (!email) return res.status(400).json({ error: 'Email query is required.' });

  try {
    const booking = await Booking.findOne({ email });
    if (!booking) return res.status(404).json({ error: 'No booking found for this email.' });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: 'Error searching booking.' });
  }
});

// ✅ Filter by event (must also come before '/:id')
router.get('/filter', async (req, res) => {
  const { event } = req.query;
  if (!event) return res.status(400).json({ error: 'Event query is required.' });

  try {
    const bookings = await Booking.find({ event });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: 'Error filtering bookings.' });
  }
});

// ✅ Get all bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch bookings.' });
  }
});

// ✅ Create a booking
router.post('/', async (req, res) => {
  const { name, email, phone, ticketType } = req.body;

  if (!name || !email || !phone || !ticketType)
    return res.status(400).json({ error: 'All fields are required.' });

  try {
    const newBooking = new Booking({ name, email, phone, ticketType });
    await newBooking.save();
    res.status(201).json(newBooking);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save booking.' });
  }
});

// ✅ Get booking by ID
router.get('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ error: 'Booking not found.' });
    res.json(booking);
  } catch (err) {
    res.status(400).json({ error: 'Invalid booking ID.' });
  }
});

// ✅ Update booking
router.put('/:id', async (req, res) => {
  try {
    const updated = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Booking not found.' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: 'Failed to update booking.' });
  }
});

// ✅ Delete booking
router.delete('/:id', async (req, res) => {
  try {
    const removed = await Booking.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Booking not found.' });
    res.json({ message: 'Booking cancelled.', removed });
  } catch (err) {
    res.status(400).json({ error: 'Invalid booking ID.' });
  }
});

module.exports = router;
