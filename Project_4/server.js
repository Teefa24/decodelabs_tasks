require('dotenv').config(); // MUST be at the very top!
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/User');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.use(express.json());

/* =========================================
   DATABASE INTEGRATION (PILLAR 2)
   ========================================= */
// Connect to MongoDB using the shielded environment variable
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('System Integrity Stable: MongoDB Connected via .env.'))
    .catch((err) => console.error('Database Connection Error:', err));


app.get('/users', async (req, res) => {
    try {
        // Retrieve all users from the MongoDB vault
        const users = await User.find();

        // Communicating State: 200 Success
        res.status(200).json({
            message: 'System Integrity Stable: Data retrieved.',
            count: users.length,
            data: users
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error while retrieving data.' });
    }
});


app.post('/users', async (req, res) => {
    try {
        const { username, role } = req.body;

        // The Gatekeeper: Mongoose handles the validation based on our schema blueprint
        const newUser = await User.create({
            username: username,
            profile: { role: role }
        });

        // Communicating State: 201 Created [cite: 399]
        res.status(201).json({
            message: 'System Integrity Stable: User created in vault.',
            user: newUser
        });

    } catch (error) {
        // Shielding: Catch duplicate unique keys (Error code 11000 in MongoDB)
        if (error.code === 11000) {
            return res.status(400).json({ 
                error: 'Data Conflict: Username already exists.' 
            });
        }
        
        // Catch malformed data (like an invalid role or missing username) [cite: 404-405]
        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: error.message });
        }

        // Server Error Fallback [cite: 414-415]
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
app.put('/users/:id', async (req, res) => {
    try {
        const { role } = req.body;

        // The Shield: Mongoose finds the specific user and updates their role
        // 'new: true' returns the updated document, 'runValidators' enforces our schema rules
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            { 'profile.role': role }, 
            { new: true, runValidators: true } 
        );

        if (!updatedUser) {
            // Communicating State: 404 Not Found [cite: 410-411]
            return res.status(404).json({ error: 'User not found in the vault.' });
        }

        res.status(200).json({
            message: 'System Integrity Stable: User updated.',
            user: updatedUser
        });

    } catch (error) {
        res.status(400).json({ error: 'Malformed Request or Invalid ID.' });
    }
});

/* =========================================
   DELETE: REMOVAL (HTTP DELETE) [cite: 639]
   ========================================= */
app.delete('/users/:id', async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({ error: 'User not found.' });
        }

        // Communicating State: 204 No Content is the standard for successful deletion [cite: 400-401]
        res.status(204).send();

    } catch (error) {
        res.status(400).json({ error: 'Invalid ID format.' });
    }
});


// Booting up the Nervous System
app.listen(PORT, () => {
    console.log(`API Gateway active and listening on port ${PORT}`);
});