import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './DestinationDetails.css';

const DestinationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDestination();
  }, [id]);

  const fetchDestination = async () => {
    try {
      const res = await axios.get(`/api/destinations/${id}`);
      setDestination(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load destination');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading destination...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!destination) return null;

  return (
    <div className="destination-details">
      <div className="container">
        <button onClick={() => navigate(-1)} className="btn btn-secondary">
          ← Back
        </button>

        <div className="card destination-header">
          <div className="destination-gallery">
            {destination.images && destination.images.length > 0 ? (
              <img src={destination.images[0]} alt={destination.name} />
            ) : (
              <div className="no-image">No image available</div>
            )}
          </div>
          <div className="destination-header-info">
            <h1>{destination.name}</h1>
            <div className="destination-badges">
              <span className="badge">{destination.category}</span>
              <span className="badge">⭐ {destination.rating}</span>
              <span className="badge">{destination.country}</span>
            </div>
            <p className="destination-description">{destination.description}</p>
            {destination.bestTimeToVisit && (
              <p className="best-time">Best time to visit: {destination.bestTimeToVisit}</p>
            )}
          </div>
        </div>

        <div className="card cost-info">
          <h2>💰 Cost Per Day</h2>
          <div className="cost-cards">
            <div className="cost-card budget">
              <h3>Budget</h3>
              <p className="cost-amount">₹{destination.costPerDay.budget.toLocaleString()}</p>
            </div>
            <div className="cost-card midrange">
              <h3>Mid-Range</h3>
              <p className="cost-amount">₹{destination.costPerDay.midRange.toLocaleString()}</p>
            </div>
            <div className="cost-card luxury">
              <h3>Luxury</h3>
              <p className="cost-amount">₹{destination.costPerDay.luxury.toLocaleString()}</p>
            </div>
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

        {destination.transportCost && (
          <div className="card">
            <h2>🚗 Transport Costs</h2>
            <div className="transport-costs">
              {destination.transportCost.fromDelhi && (
                <div className="transport-item">
                  <span>From Delhi</span>
                  <span>₹{destination.transportCost.fromDelhi.toLocaleString()}</span>
                </div>
              )}
              {destination.transportCost.fromMumbai && (
                <div className="transport-item">
                  <span>From Mumbai</span>
                  <span>₹{destination.transportCost.fromMumbai.toLocaleString()}</span>
                </div>
              )}
              {destination.transportCost.fromBangalore && (
                <div className="transport-item">
                  <span>From Bangalore</span>
                  <span>₹{destination.transportCost.fromBangalore.toLocaleString()}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DestinationDetails;

