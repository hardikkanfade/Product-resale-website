const express = require('express');
const router = express.Router();
const Item = require('../models/Item');
const Appointment = require('../models/Appointment');

// Show booking form for an item
router.get('/:itemId', async (req, res) => {
    try {
        const item = await Item.findById(req.params.itemId);
        if (!item) {
            return res.status(404).send('Item not found');
        }
        
        // Pass success query parameter if it exists
        const success = req.query.success === 'true';
        res.render('book', { item, success });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Save appointment to DB
router.post('/:itemId', async (req, res) => {
    try {
        const item = await Item.findById(req.params.itemId);
        if (!item) {
            return res.status(404).send('Item not found');
        }

        const { buyerName, buyerEmail, date, time, message } = req.body;
        
        const newAppointment = new Appointment({
            itemId: item._id,
            itemName: item.name,
            buyerName,
            buyerEmail,
            date,
            time,
            message
        });
        
        await newAppointment.save();
        res.redirect(`/book/${item._id}?success=true`);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error booking appointment');
    }
});

module.exports = router;
