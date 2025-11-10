import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './PlanDetails.css';

const PlanDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchPlan();
  }, [id]);

  const fetchPlan = async () => {
    try {
      const res = await axios.get(`/api/plans/${id}`);
      setPlan(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load plan');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await axios.put(`/api/plans/${id}/save`);
      setPlan({ ...plan, status: 'saved' });
      alert('Plan saved successfully!');
    } catch (err) {
      alert('Failed to save plan');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this plan?')) {
      try {
        await axios.delete(`/api/plans/${id}`);
        navigate('/my-plans');
      } catch (err) {
        alert('Failed to delete plan');
      }
    }
  };

  if (loading) return <div className="loading">Loading plan...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!plan) return null;

  const destination = plan.destination;

  return (
    <div className="plan-details">
      <div className="container">
        <div className="plan-header">
          <button onClick={() => navigate(-1)} className="btn btn-secondary">
            ← Back
          </button>
          <div className="plan-actions">
            {plan.status !== 'saved' && (
              <button onClick={handleSave} className="btn btn-success" disabled={saving}>
                {saving ? 'Saving...' : '💾 Save Plan'}
              </button>
            )}
            <button onClick={handleDelete} className="btn btn-danger">
              🗑️ Delete
            </button>
          </div>
        </div>

        <div className="card destination-overview">
          <div className="destination-images">
            {destination.images && destination.images.length > 0 ? (
              <img src={destination.images[0]} alt={destination.name} />
            ) : (
              <div className="no-image">No image available</div>
            )}
          </div>
          <div className="destination-info">
            <h1>{destination.name}</h1>
            <p className="destination-description">{destination.description}</p>
            <div className="destination-meta">
              <span className="badge">{destination.category}</span>
              <span className="badge">⭐ {destination.rating}</span>
              <span className="badge">{destination.country}</span>
            </div>
            {destination.bestTimeToVisit && (
              <p className="best-time">Best time to visit: {destination.bestTimeToVisit}</p>
            )}
          </div>
        </div>

        <div className="cost-breakdown card">
          <h2>💰 Cost Breakdown</h2>
          <div className="cost-grid">
            <div className="cost-item">
              <span className="cost-label">Accommodation</span>
              <span className="cost-value">₹{plan.costBreakdown.accommodation.toLocaleString()}</span>
            </div>
            <div className="cost-item">
              <span className="cost-label">Food</span>
              <span className="cost-value">₹{plan.costBreakdown.food.toLocaleString()}</span>
            </div>
            <div className="cost-item">
              <span className="cost-label">Transport</span>
              <span className="cost-value">₹{plan.costBreakdown.transport.toLocaleString()}</span>
            </div>
            <div className="cost-item">
              <span className="cost-label">Activities</span>
              <span className="cost-value">₹{plan.costBreakdown.activities.toLocaleString()}</span>
            </div>
            <div className="cost-item">
              <span className="cost-label">Miscellaneous</span>
              <span className="cost-value">₹{plan.costBreakdown.miscellaneous.toLocaleString()}</span>
            </div>
            <div className="cost-item total">
              <span className="cost-label">Total Estimated Cost</span>
              <span className="cost-value">₹{plan.costBreakdown.total.toLocaleString()}</span>
            </div>
          </div>
          <div className="budget-info">
            <p>Your Budget: ₹{plan.budget.toLocaleString()}</p>
            <p className={plan.costBreakdown.total <= plan.budget ? 'success' : 'error'}>
              {plan.costBreakdown.total <= plan.budget 
                ? `✅ Within budget (₹${(plan.budget - plan.costBreakdown.total).toLocaleString()} remaining)`
                : `⚠️ Over budget by ₹${(plan.costBreakdown.total - plan.budget).toLocaleString()}`
              }
            </p>
          </div>
        </div>

        <div className="itinerary card">
          <h2>📅 Day-by-Day Itinerary</h2>
          <div className="itinerary-days">
            {plan.itinerary.map((day, index) => (
              <div key={index} className="itinerary-day">
                <h3>Day {day.day}</h3>
                <div className="day-activities">
                  {day.activities && day.activities.length > 0 ? (
                    day.activities.map((activity, actIndex) => (
                      <div key={actIndex} className="activity">
                        <span className="activity-time">{activity.time}</span>
                        <span className="activity-name">{activity.activity}</span>
                        <span className="activity-cost">₹{activity.cost}</span>
                      </div>
                    ))
                  ) : (
                    <p className="no-activities">No activities scheduled</p>
                  )}
                </div>
                <div className="day-meals">
                  <div className="meal-item">
                    <span>Breakfast</span>
                    <span>₹{day.meals.breakfast}</span>
                  </div>
                  <div className="meal-item">
                    <span>Lunch</span>
                    <span>₹{day.meals.lunch}</span>
                  </div>
                  <div className="meal-item">
                    <span>Dinner</span>
                    <span>₹{day.meals.dinner}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {destination.popularActivities && destination.popularActivities.length > 0 && (
          <div className="card">
            <h2>🎯 Popular Activities</h2>
            <div className="activities-list">
              {destination.popularActivities.map((activity, index) => (
                <span key={index} className="activity-badge">{activity}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlanDetails;

