const mongoose = require("mongoose");

// mongoose schemas
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: false,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    gender: {
        type: String,
        required: true,
        enum: ["male", "female", "prefer not to say"],
        default: "prefer not to say"
    },
    job_description: {
        type: String,
        required: false,
    }
}, { timestamps: true });

// mongoose model
const User = mongoose.model('user', userSchema);

module.exports = User;