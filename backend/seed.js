const mongoose = require('mongoose');
const Destination = require('./models/Destination');
require('dotenv').config();

const destinations = [
  {
    name: 'Manali',
    description: 'A beautiful hill station in Himachal Pradesh, known for its snow-capped mountains, adventure sports, and scenic beauty.',
    category: 'Hill Station',
    country: 'India',
    region: 'Himachal Pradesh',
    images: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800'
    ],
    costPerDay: {
      budget: 1500,
      midRange: 3000,
      luxury: 6000
    },
    rating: 4.5,
    popularActivities: ['Skiing', 'Paragliding', 'Trekking', 'River Rafting'],
    bestTimeToVisit: 'October to February',
    transportCost: {
      fromDelhi: 2000,
      fromMumbai: 5000,
      fromBangalore: 6000
    }
  },
  {
    name: 'Goa',
    description: 'Famous beach destination with golden sands, vibrant nightlife, and Portuguese heritage.',
    category: 'Beach',
    country: 'India',
    region: 'Goa',
    images: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800'
    ],
    costPerDay: {
      budget: 2000,
      midRange: 4000,
      luxury: 8000
    },
    rating: 4.7,
    popularActivities: ['Beach Hopping', 'Water Sports', 'Nightlife', 'Seafood'],
    bestTimeToVisit: 'November to March',
    transportCost: {
      fromDelhi: 6000,
      fromMumbai: 2000,
      fromBangalore: 3000
    }
  },
  {
    name: 'Taj Mahal, Agra',
    description: 'One of the Seven Wonders of the World, a magnificent marble mausoleum.',
    category: 'Heritage',
    country: 'India',
    region: 'Uttar Pradesh',
    images: [
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800',
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800'
    ],
    costPerDay: {
      budget: 1200,
      midRange: 2500,
      luxury: 5000
    },
    rating: 4.8,
    popularActivities: ['Taj Mahal Visit', 'Agra Fort', 'Fatehpur Sikri', 'Local Cuisine'],
    bestTimeToVisit: 'October to March',
    transportCost: {
      fromDelhi: 1000,
      fromMumbai: 4000,
      fromBangalore: 5000
    }
  },
  {
    name: 'Rishikesh',
    description: 'Yoga capital of the world, spiritual hub with adventure activities like rafting and bungee jumping.',
    category: 'Adventure',
    country: 'India',
    region: 'Uttarakhand',
    images: [
      'https://images.unsplash.com/photo-1580584126903-c17d41830450?w=800',
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=800'
    ],
    costPerDay: {
      budget: 1300,
      midRange: 2800,
      luxury: 5500
    },
    rating: 4.4,
    popularActivities: ['River Rafting', 'Bungee Jumping', 'Yoga', 'Trekking'],
    bestTimeToVisit: 'March to June, September to November',
    transportCost: {
      fromDelhi: 1500,
      fromMumbai: 4500,
      fromBangalore: 5500
    }
  },
  {
    name: 'Varanasi',
    description: 'Spiritual capital of India, ancient city on the banks of Ganges with rich cultural heritage.',
    category: 'Cultural',
    country: 'India',
    region: 'Uttar Pradesh',
    images: [
      'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=800',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800'
    ],
    costPerDay: {
      budget: 1000,
      midRange: 2200,
      luxury: 4500
    },
    rating: 4.3,
    popularActivities: ['Ganga Aarti', 'Temple Visits', 'Boat Ride', 'Street Food'],
    bestTimeToVisit: 'October to March',
    transportCost: {
      fromDelhi: 1200,
      fromMumbai: 4200,
      fromBangalore: 5200
    }
  },
  {
    name: 'Mumbai',
    description: 'Financial capital of India, bustling metropolis with beaches, Bollywood, and diverse culture.',
    category: 'City',
    country: 'India',
    region: 'Maharashtra',
    images: [
      'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=800',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800'
    ],
    costPerDay: {
      budget: 2500,
      midRange: 5000,
      luxury: 10000
    },
    rating: 4.2,
    popularActivities: ['Marine Drive', 'Gateway of India', 'Street Food', 'Shopping'],
    bestTimeToVisit: 'November to February',
    transportCost: {
      fromDelhi: 5000,
      fromMumbai: 0,
      fromBangalore: 3000
    }
  },
  {
    name: 'Shimla',
    description: 'Queen of Hills, charming hill station with colonial architecture and scenic beauty.',
    category: 'Hill Station',
    country: 'India',
    region: 'Himachal Pradesh',
    images: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800'
    ],
    costPerDay: {
      budget: 1400,
      midRange: 3200,
      luxury: 6500
    },
    rating: 4.6,
    popularActivities: ['Toy Train', 'Ice Skating', 'Trekking', 'Shopping'],
    bestTimeToVisit: 'March to June, December to January',
    transportCost: {
      fromDelhi: 1800,
      fromMumbai: 4800,
      fromBangalore: 5800
    }
  },
  {
    name: 'Kerala Backwaters',
    description: 'Serene backwaters with houseboats, lush greenery, and traditional culture.',
    category: 'Cultural',
    country: 'India',
    region: 'Kerala',
    images: [
      'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=800',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800'
    ],
    costPerDay: {
      budget: 1800,
      midRange: 3500,
      luxury: 7000
    },
    rating: 4.7,
    popularActivities: ['Houseboat Stay', 'Ayurveda', 'Kathakali', 'Spice Plantations'],
    bestTimeToVisit: 'November to February',
    transportCost: {
      fromDelhi: 7000,
      fromMumbai: 4000,
      fromBangalore: 2000
    }
  }
];

async function seed() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/travel-planner';
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    await Destination.deleteMany({});
    await Destination.insertMany(destinations);
    console.log('Destinations seeded successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding:', error);
    process.exit(1);
  }
}

seed();

