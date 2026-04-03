require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json()); // Allows us to parse JSON data in requests

// Basic Route
app.get('/', (req, res) => {
    res.send('Ukufunda API is running...');
});

const PORT = process.env.PORT || 5000;

app.use('/api/inquiries', require('./routes/inquiryRoutes'));

app.listen(PORT, () => {
    console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});