import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './PlanGenerator.css';

const PlanGenerator = () => {
  const [formData, setFormData] = useState({
    budget: '',
    category: '',
    duration: '',
    numberOfPeople: '1',
    region: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const categories = [
    'Hill Station',
    'Beach',
    'Heritage',
    'City',
    'Adventure',
    'Cultural',
    'Wildlife'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('/api/plans/generate', {
        budget: Number(formData.budget),
        category: formData.category,
        duration: Number(formData.duration),
        numberOfPeople: Number(formData.numberOfPeople),
        region: formData.region || undefined
      });

      navigate(`/plan/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate plan. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="plan-generator">
      <div className="container">
        <div className="generator-header">
          <h1>🎯 Generate Your Travel Plan</h1>
          <p>Fill in your preferences and let AI create the perfect travel plan for you!</p>
        </div>

        <div className="card generator-form">
          {error && <div className="error">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Budget (₹)</label>
                <input
                  type="number"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  required
                  min="1000"
                  placeholder="e.g., 50000"
                />
              </div>

              <div className="form-group">
                <label>Number of People</label>
                <input
                  type="number"
                  name="numberOfPeople"
                  value={formData.numberOfPeople}
                  onChange={handleChange}
                  required
                  min="1"
                  max="20"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Travel Duration (Days)</label>
                <input
                  type="number"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  required
                  min="1"
                  max="30"
                  placeholder="e.g., 5"
                />
              </div>

              <div className="form-group">
                <label>Preferred Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Preferred Region (Optional)</label>
              <input
                type="text"
                name="region"
                value={formData.region}
                onChange={handleChange}
                placeholder="e.g., Himachal Pradesh, Goa, etc."
              />
            </div>

            <button type="submit" className="btn btn-primary btn-large btn-block" disabled={loading}>
              {loading ? 'Generating Plan...' : '🚀 Generate My Travel Plan'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PlanGenerator;

