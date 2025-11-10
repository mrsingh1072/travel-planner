import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home">
      <div className="hero">
        <div className="hero-content">
          <h1>🌍 AI Budget Travel Planner</h1>
          <p className="hero-subtitle">
            Plan your perfect trip within your budget. Get AI-powered suggestions for destinations, 
            accommodations, activities, and itineraries tailored just for you.
          </p>
          {user ? (
            <Link to="/generate" className="btn btn-primary btn-large">
              Start Planning Your Trip
            </Link>
          ) : (
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-large">
                Get Started Free
              </Link>
              <Link to="/login" className="btn btn-secondary btn-large">
                Login
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="container">
        <div className="features">
          <h2>Why Choose AI Travel Planner?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Budget-Friendly</h3>
              <p>Get travel plans that fit perfectly within your budget. No surprises, just smart planning.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Personalized</h3>
              <p>Choose your preferences - beach, hill station, adventure, or cultural - and get tailored suggestions.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📅</div>
              <h3>Complete Itinerary</h3>
              <p>Get day-by-day itineraries with activities, meals, and cost breakdowns.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💾</div>
              <h3>Save & Manage</h3>
              <p>Save your plans, view past trips, and regenerate with new preferences anytime.</p>
            </div>
          </div>
        </div>

        <div className="how-it-works">
          <h2>How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Enter Your Details</h3>
              <p>Set your budget, choose preferences, duration, and number of travelers.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>AI Generates Plan</h3>
              <p>Our AI engine analyzes your requirements and suggests the best destinations.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Review & Save</h3>
              <p>Review your personalized itinerary with cost breakdown and save for later.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

