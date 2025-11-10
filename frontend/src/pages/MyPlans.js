import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './MyPlans.css';

const MyPlans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await axios.get('/api/plans/my-plans');
      setPlans(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load plans');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this plan?')) {
      try {
        await axios.delete(`/api/plans/${id}`);
        setPlans(plans.filter(plan => plan._id !== id));
      } catch (err) {
        alert('Failed to delete plan');
      }
    }
  };

  if (loading) return <div className="loading">Loading your plans...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="my-plans">
      <div className="container">
        <div className="plans-header">
          <h1>📋 My Travel Plans</h1>
          <Link to="/generate" className="btn btn-primary">
            + Create New Plan
          </Link>
        </div>

        {plans.length === 0 ? (
          <div className="card empty-state">
            <p>You don't have any travel plans yet.</p>
            <Link to="/generate" className="btn btn-primary">
              Create Your First Plan
            </Link>
          </div>
        ) : (
          <div className="plans-grid">
            {plans.map(plan => (
              <div key={plan._id} className="card plan-card">
                {plan.destination && plan.destination.images && plan.destination.images[0] && (
                  <div className="plan-image">
                    <img src={plan.destination.images[0]} alt={plan.destination.name} />
                  </div>
                )}
                <div className="plan-content">
                  <h3>{plan.destination?.name || 'Unknown Destination'}</h3>
                  <div className="plan-meta">
                    <span className="badge">{plan.category}</span>
                    <span className="badge">{plan.duration} days</span>
                    <span className="badge">{plan.numberOfPeople} {plan.numberOfPeople === 1 ? 'person' : 'people'}</span>
                  </div>
                  <div className="plan-details">
                    <p><strong>Budget:</strong> ₹{plan.budget.toLocaleString()}</p>
                    <p><strong>Total Cost:</strong> ₹{plan.costBreakdown?.total.toLocaleString() || 'N/A'}</p>
                    <p><strong>Status:</strong> <span className={`status status-${plan.status}`}>{plan.status}</span></p>
                  </div>
                  <div className="plan-actions">
                    <Link to={`/plan/${plan._id}`} className="btn btn-primary btn-sm">
                      View Details
                    </Link>
                    <button 
                      onClick={() => handleDelete(plan._id)} 
                      className="btn btn-danger btn-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPlans;

