const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Hill Station', 'Beach', 'Heritage', 'City', 'Adventure', 'Cultural', 'Wildlife']
  },
  country: {
    type: String,
    required: true
  },
  region: {
    type: String,
    required: true
  },
  images: [{
    type: String
  }],
  costPerDay: {
    budget: {
      type: Number,
      required: true
    },
    midRange: {
      type: Number,
      required: true
    },
    luxury: {
      type: Number,
      required: true
    }
  },
  rating: {
    type: Number,
    default: 4.0,
    min: 0,
    max: 5
  },
  popularActivities: [{
    type: String
  }],
  bestTimeToVisit: {
    type: String
  },
  transportCost: {
    fromDelhi: Number,
    fromMumbai: Number,
    fromBangalore: Number
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Destination', destinationSchema);

