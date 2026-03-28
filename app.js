require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/used-items-portal';

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Routes
const itemRoutes = require('./routes/items');
const appointmentRoutes = require('./routes/appointments');
const adminRoutes = require('./routes/admin');

app.use('/', itemRoutes);
app.use('/book', appointmentRoutes);
app.use('/admin', adminRoutes);

// Database connection
mongoose.connect(MONGO_URI)
  .then(() => {
      console.log('Connected to MongoDB');
      app.listen(PORT, () => {
          console.log(`Server is running on http://localhost:${PORT}`);
      });
  })
  .catch((err) => {
      console.error('Error connecting to MongoDB:', err);
  });
