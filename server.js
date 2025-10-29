const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let bookings = [];
let nextId = 1;


function validateBooking(payload) {
  const { name, email, phone, ticketType } = payload || {};
  if (!name || !email || !phone || !ticketType)
    return 'All fields (name, email, phone, ticketType) are required.';
  return null;
}


app.get('/api/bookings', (req, res) => {
  res.json(bookings);
});


app.post('/api/bookings', (req, res) => {
  const error = validateBooking(req.body);
  if (error) return res.status(400).json({ error });

  const newBooking = {
    id: nextId++,
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    ticketType: req.body.ticketType,
    createdAt: new Date().toISOString(),
  };

  bookings.push(newBooking);
  res.status(201).json(newBooking);
});

app.get('/api/bookings/:id', (req, res) => {
  const id = Number(req.params.id);
  const booking = bookings.find(b => b.id === id);
  if (!booking) return res.status(404).json({ error: 'Booking not found.' });
  res.json(booking);
});


app.put('/api/bookings/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = bookings.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ error: 'Booking not found.' });

  const updated = { ...bookings[index], ...req.body };
  const error = validateBooking(updated);
  if (error) return res.status(400).json({ error });

  bookings[index] = updated;
  res.json(updated);
});


app.delete('/api/bookings/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = bookings.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ error: 'Booking not found.' });

  const removed = bookings.splice(index, 1)[0];
  res.json({ message: 'Booking cancelled.', removed });
});

app.listen(PORT, () => {
  console.log(`✅ Synergia Booking API running on http://localhost:${PORT}`);
});
