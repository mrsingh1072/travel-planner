const mongoose = require('mongoose');

const itineraryDaySchema = new mongoose.Schema({
  day: {
    type: Number,
    required: true
  },
  activities: [{
    time: String,
    activity: String,
    cost: Number
  }],
  meals: {
    breakfast: Number,
    lunch: Number,
    dinner: Number
  }
});

const travelPlanSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  destination: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Destination',
    required: true
  },
  budget: {
    type: Number,
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  numberOfPeople: {
    type: Number,
    required: true,
    default: 1
  },
  category: {
    type: String,
    required: true
  },
  region: {
    type: String
  },
  itinerary: [itineraryDaySchema],
  costBreakdown: {
    accommodation: Number,
    food: Number,
    transport: Number,
    activities: Number,
    miscellaneous: Number,
    total: Number
  },
  status: {
    type: String,
    enum: ['draft', 'saved', 'completed'],
    default: 'draft'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('TravelPlan', travelPlanSchema);

