const express = require('express');
const Destination = require('../models/Destination');

const router = express.Router();

// Get all destinations
router.get('/', async (req, res) => {
  try {
    const { category, country, region } = req.query;
    const query = {};

    if (category) query.category = category;
    if (country) query.country = country;
    if (region) query.region = region;

    const destinations = await Destination.find(query);
    res.json(destinations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single destination
router.get('/:id', async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }
    res.json(destination);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

