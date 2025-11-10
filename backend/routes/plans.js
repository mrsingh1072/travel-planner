const express = require('express');
const TravelPlan = require('../models/TravelPlan');
const Destination = require('../models/Destination');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Generate travel plan
router.post('/generate', auth, async (req, res) => {
  try {
    const { budget, category, duration, numberOfPeople, region } = req.body;

    // Find matching destinations
    const query = { category };
    if (region) query.region = region;

    let destinations = await Destination.find(query);

    // Filter destinations based on budget
    const budgetPerPerson = budget / numberOfPeople;
    const budgetPerDay = budgetPerPerson / duration;

    destinations = destinations.filter(dest => {
      const avgCost = (dest.costPerDay.budget + dest.costPerDay.midRange) / 2;
      return avgCost <= budgetPerDay * 1.2; // Allow 20% buffer
    });

    if (destinations.length === 0) {
      return res.status(404).json({ 
        message: 'No destinations found matching your criteria. Try adjusting your budget or preferences.' 
      });
    }

    // Select best matching destination (closest to budget)
    let selectedDestination = destinations[0];
    let minDiff = Math.abs(
      (selectedDestination.costPerDay.budget + selectedDestination.costPerDay.midRange) / 2 - budgetPerDay
    );

    destinations.forEach(dest => {
      const avgCost = (dest.costPerDay.budget + dest.costPerDay.midRange) / 2;
      const diff = Math.abs(avgCost - budgetPerDay);
      if (diff < minDiff) {
        minDiff = diff;
        selectedDestination = dest;
      }
    });

    // Generate itinerary
    const itinerary = generateItinerary(duration, selectedDestination);
    
    // Calculate cost breakdown
    const costBreakdown = calculateCostBreakdown(
      selectedDestination,
      duration,
      numberOfPeople,
      budget
    );

    // Create travel plan
    const travelPlan = new TravelPlan({
      userId: req.user._id,
      destination: selectedDestination._id,
      budget,
      duration,
      numberOfPeople,
      category,
      region,
      itinerary,
      costBreakdown,
      status: 'draft'
    });

    await travelPlan.save();
    await travelPlan.populate('destination');

    res.json(travelPlan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user's travel plans
router.get('/my-plans', auth, async (req, res) => {
  try {
    const plans = await TravelPlan.find({ userId: req.user._id })
      .populate('destination')
      .sort({ createdAt: -1 });
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single plan
router.get('/:id', auth, async (req, res) => {
  try {
    const plan = await TravelPlan.findById(req.params.id).populate('destination');
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    // Check if user owns the plan
    if (plan.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Save plan
router.put('/:id/save', auth, async (req, res) => {
  try {
    const plan = await TravelPlan.findById(req.params.id);
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    if (plan.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    plan.status = 'saved';
    await plan.save();
    await plan.populate('destination');

    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete plan
router.delete('/:id', auth, async (req, res) => {
  try {
    const plan = await TravelPlan.findById(req.params.id);
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    if (plan.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await TravelPlan.findByIdAndDelete(req.params.id);
    res.json({ message: 'Plan deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Helper functions
function generateItinerary(duration, destination) {
  const itinerary = [];
  const activities = destination.popularActivities || [];
  const defaultActivities = [
    'Explore local attractions',
    'Visit popular spots',
    'Enjoy local culture',
    'Sightseeing tour',
    'Shopping and local markets',
    'Relax and unwind'
  ];

  // Combine destination activities with defaults
  const allActivities = activities.length > 0 
    ? [...activities, ...defaultActivities]
    : defaultActivities;

  for (let day = 1; day <= duration; day++) {
    const dayActivities = [];
    
    // Rotate through activities for variety
    const activityIndex = (day - 1) % allActivities.length;
    const nextActivityIndex = (day) % allActivities.length;
    const thirdActivityIndex = (day + 1) % allActivities.length;
    
    // Morning activity
    dayActivities.push({
      time: '09:00 AM',
      activity: allActivities[activityIndex] || 'Explore local attractions',
      cost: Math.floor(Math.random() * 500) + 200
    });

    // Afternoon activity
    if (day <= duration - 1 || allActivities.length > 1) {
      dayActivities.push({
        time: '02:00 PM',
        activity: allActivities[nextActivityIndex] || 'Visit popular spots',
        cost: Math.floor(Math.random() * 500) + 200
      });
    }

    // Evening activity
    if (day <= duration - 2 || allActivities.length > 2) {
      dayActivities.push({
        time: '06:00 PM',
        activity: allActivities[thirdActivityIndex] || 'Enjoy local culture',
        cost: Math.floor(Math.random() * 500) + 200
      });
    }

    itinerary.push({
      day,
      activities: dayActivities,
      meals: {
        breakfast: 150,
        lunch: 300,
        dinner: 400
      }
    });
  }

  return itinerary;
}

function calculateCostBreakdown(destination, duration, numberOfPeople, totalBudget) {
  const avgCostPerDay = (destination.costPerDay.budget + destination.costPerDay.midRange) / 2;
  
  const accommodation = avgCostPerDay * duration * numberOfPeople * 0.4;
  const food = 850 * duration * numberOfPeople; // 150+300+400 per person per day
  const transport = destination.transportCost?.fromDelhi || 5000 * numberOfPeople;
  const activities = avgCostPerDay * duration * numberOfPeople * 0.2;
  const miscellaneous = totalBudget * 0.1;
  
  const total = accommodation + food + transport + activities + miscellaneous;

  return {
    accommodation: Math.round(accommodation),
    food: Math.round(food),
    transport: Math.round(transport),
    activities: Math.round(activities),
    miscellaneous: Math.round(miscellaneous),
    total: Math.round(total)
  };
}

module.exports = router;

