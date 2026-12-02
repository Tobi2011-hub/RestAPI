
 // Import required packages
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Import the User model
const User = require("./models/User");

// Load environment variables from config/.env
dotenv.config({ path: "./config/.env" });

// Initialize Express
const app = express();

// Middleware to read JSON data
app.use(express.json());

// Middleware to read x-www-form-urlencoded data from Postman
app.use(express.urlencoded({ extended: true }));

// ===================================
// GET ROUTE - Get all users
// ===================================
app.get("/users", async (req, res) => {
    try {
        // Find all users in the database
        const users = await User.find();

        // Return all users
        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ===================================
// POST ROUTE - Add a new user
// ===================================
app.post("/users", async (req, res) => {
    try {
        // Create a new user using the request body
        const newUser = new User({
            name: req.body.name,
            email: req.body.email,
            age: req.body.age,
            country: req.body.country
        });

        // Save the new user to MongoDB
        const savedUser = await newUser.save();

        // Return the newly created user
        res.status(201).json(savedUser);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// ===================================
// PUT ROUTE - Update a user by ID
// ===================================
app.put("/users/:id", async (req, res) => {
    try {
        // Find the user by ID and update their details
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        // Check if the user exists
        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        // Return the updated user
        res.status(200).json(updatedUser);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// ===================================
// DELETE ROUTE - Delete a user by ID
// ===================================
app.delete("/users/:id", async (req, res) => {
    try {
        // Find the user by ID and delete them
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        // Check if the user exists
        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        // Return a success message
        res.status(200).json({
            message: "User deleted successfully",
            deletedUser
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// ===================================
// CONNECT TO MONGODB AND START SERVER
// ===================================
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        // Start the server on the specified port
        app.listen(process.env.PORT, () => {
            console.log(`Server running on port ${process.env.PORT}`);
        });
    })
    .catch((error) => {
        console.log("Database connection error:", error);
    });
