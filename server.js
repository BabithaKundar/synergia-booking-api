const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');


dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

const bookingRoutes = require('./routes/bookingRoutes');
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection failed:", err));

// Use routes
app.use('/api/bookings', bookingRoutes);

app.listen(PORT, () => {
  console.log(`✅ Synergia Booking API running on http://localhost:${PORT}`);
});
