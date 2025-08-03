const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
const patientsRouter = require('./routes/patients');
const doctorsRotuer = require('./routes/doctors');
const appointmentRouter = require('./routes/appointments');
require('dotenv').config();

// Middleware
app.use(express.json());
app.use(cors({
    origin: "*",
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true
}));

// Routes
app.use('/patients', patientsRouter);
app.use('/doctors', doctorsRotuer);
app.use('/appointments', appointmentRouter);

// ✅ Hardcoded port to avoid EADDRINUSE error
const port = 5050;

// MongoDB URI selection based on environment
let uri = '';
process.env.NODE_ENV === 'test' ? uri = process.env.ATLAS_URI_TEST : uri = process.env.ATLAS_URI;

// MongoDB Connection
mongoose.connect(uri, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useUnifiedTopology: true,
    useFindAndModify: false
}, (err) => {
    if (!err) {
        console.log("✅ Connection to database successful!");
    } else {
        console.error("❌ Database connection error:", err);
    }
});

// Utility Functions
function getCurrentTime() {
    const date = new Date();
    console.log("🕒 Current Time:", date);
}

function getEndDateTime(dateTime) {
    const hrs = (parseInt(dateTime.split('T')[1].split(':')[0]) + 1).toString().padStart(2, '0');
    const time = hrs + ':00:00';
    const date = dateTime.split('T')[0];
    return date + 'T' + time;
}

// Start Server
app.listen(port, () => {
    console.log(`🚀 Server listening on port ${port}`);
    console.log(`NODE_ENV = ${process.env.NODE_ENV}`);
    getCurrentTime();
    console.log("⏭️ Example end time:", getEndDateTime("2021-03-22T09:00:00"));
});

// Test route
app.get('/', (req, res) => {
    res.status(200).json("Hello");
});

module.exports = app;