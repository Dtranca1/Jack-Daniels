/**
 * File: server.js
 * Purpose: Backend server instructions to make the node server function
 */

const express = require('express');
const db = require('./dbserver');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const reminderRoutes = require('./routes/reminders');
const categoryRoutes = require('./routes/categories');
const eventRoutes = require('./routes/events');

const app = express();
const PORT = process.env.PORT || 3000;

// enable CORS
app.use(cors());

// middleware to parse incoming JSON requests
app.use(express.json());

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/reminders', reminderRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/events', eventRoutes);

// serves frontend files from public
app.use(express.static(path.join(__dirname, "..")));

// dashboard is the homepage
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "dashboard.html"));
});

// starts server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = { app, db };