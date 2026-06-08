const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// The Neurotransmitter: Middleware to parse incoming JSON payloads
app.use(express.json());

// The Brain/Database: Lightweight in-memory array for rapid deployment
const users = [];


app.get('/users', (req, res) => {
    // Communicating State: 200 Success (Implicit Info/Success)
    res.status(200).json({
        message: 'System Integrity Stable: Data retrieved.',
        count: users.length,
        data: users
    });
});


app.post('/users', (req, res) => {
    const { username, role } = req.body;

    // The Gatekeeper Rule Layer 1: Syntactic Validation
    if (!username || !role) {
        return res.status(400).json({ 
            error: 'Malformed Data: Username and role are required.' 
        });
    }

    // The Gatekeeper Rule Layer 2: Semantic Validation
    const validRoles = ['admin', 'user', 'guest'];
    if (!validRoles.includes(role)) {
        return res.status(400).json({ 
            error: 'Malformed Data: Unauthorized role assignment.' 
        });
    }

    // Data Persistence: Pushing to the in-memory array
    const newUser = {
        id: users.length + 101, // Simple sequential ID generation
        username: username,
        profile: { role: role },
        timestamp: new Date().toISOString()
    };
    
    users.push(newUser);

    // Communicating State: Success
    res.status(201).json({
        message: 'System Integrity Stable: User created.',
        user: newUser
    });
});

// Booting up the Nervous System
app.listen(PORT, () => {
    console.log(`API Gateway active and listening on port ${PORT}`);
});