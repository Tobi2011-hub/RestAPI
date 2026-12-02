
// Import mongoose
const mongoose = require("mongoose");

// Create the User Schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    age: {
        type: Number,
        required: true
    },

    country: {
        type: String,
        required: true
    }
});

// Create the User model
const User = mongoose.model("User", userSchema);

// Export the User model
module.exports = User;
