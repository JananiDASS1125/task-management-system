
const express = require("express");

// Create an Express application
const app = express();

// Define the server port
const PORT = 5000;

// Create our first API route
app.get("/", (req, res) => {
    res.send("Welcome to Task Management System!");
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
