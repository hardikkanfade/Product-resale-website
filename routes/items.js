const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// Homepage - list all items
router.get('/', async (req, res) => {
    try {
        const category = req.query.category;
        const filter = category ? { category } : {};
        const items = await Item.find(filter).sort({ createdAt: -1 });
        res.render('index', { items, category });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Show post item form
router.get('/post-item', (req, res) => {
    res.render('post-item');
});

// Save item to DB
router.post('/post-item', async (req, res) => {
    try {
        const { name, category, price, location, description, sellerName, sellerPhone } = req.body;
        
        const newItem = new Item({
            name, category, price, location, description, sellerName, sellerPhone
        });
        
        await newItem.save();
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error saving item');
    }
});

module.exports = router;
