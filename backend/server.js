// server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db'); // Make sure your DB connection works
const authRoutes = require('./routes/authRoutes'); 
const vehicleRoutes = require('./routes/vehicleRoutes');
const driverRoutes = require('./routes/driverRoutes');
const deliveryRoutes = require("./routes/deliveryRoutes");

const app = express();

// ✅ Enable CORS for frontend URL from .env
app.use(cors({
    origin: process.env.FRONTEND_URL, // frontend URL from .env
    credentials: true,                // allows cookies if needed
}));

// ✅ Parse JSON bodies
app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.send('Backend is working 🚀');
});

// ✅ Auth routes
app.use('/api/auth', authRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/drivers', driverRoutes);
app.use("/api/deliveries", deliveryRoutes);

// Global error handler (optional but recommended)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ status: 'error', message: 'Something went wrong!' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} 🚀`);
});