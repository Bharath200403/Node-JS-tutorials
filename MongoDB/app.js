require('dotenv').config();   // MUST be first
const mongoose = require('mongoose');
const express = require('express');

const connectDB = async () => {
    try {
        if (!process.env.DATABASE_URI) {
            throw new Error("DATABASE_URI not found in .env");
        }

        const conn = await mongoose.connect(process.env.DATABASE_URI);

        console.log(`MongoDB Connected: ${conn.connection.host}`);

    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};


const app = express();

// Connect to Database
connectDB();

// Basic route
app.get('/', (req, res) => {
    res.send("Server Running");
});

app.listen(5000, () => {
    console.log("Server started on port 5000");
});

mongoose.connection.on('connected', () => {
    console.log('Mongoose connected');
});

mongoose.connection.on('error', err => {
    console.log('Mongoose error:', err);
});

process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log('MongoDB disconnected');
    process.exit(0);
});