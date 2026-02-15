const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// GET all events with filtering
router.get('/', async (req, res) => {
    try {
        const { search, category, location } = req.query;
        let query = {};

        // If user searches for a name, use Regex for a flexible search
        if (search) query.name = { $regex: search, $options: 'i' }; 
        if (category) query.category = category;
        if (location) query.location = location;

        const events = await Event.find(query);
        res.json(events);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;