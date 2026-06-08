const mongoose = require('mongoose');

// Defining the strict structure of our data
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    profile: {
        role: {
            type: String,
            required: true,
            // Adding an extra layer of semantic validation
            enum: ['admin', 'user', 'guest'], 
            default: 'user'
        }
    }
}, { 
    timestamps: true 
});

module.exports = mongoose.model('User', userSchema);