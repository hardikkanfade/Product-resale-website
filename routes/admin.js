const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

// View all appointments (Admin Dashboard)
router.get('/', async (req, res) => {
    try {
        const appointments = await Appointment.find().sort({ createdAt: -1 });
        res.render('admin', { appointments });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
