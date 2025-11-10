import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminPanel.css';

const AdminPanel = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingDestination, setEditingDestination] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    country: '',
    region: '',
    images: '',
    costPerDay: {
      budget: '',
      midRange: '',
      luxury: ''
    },
    rating: '4.0',
    popularActivities: '',
    bestTimeToVisit: '',
    transportCost: {
      fromDelhi: '',
      fromMumbai: '',
      fromBangalore: ''
    }
  });

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      const res = await axios.get('/api/admin/destinations');
      setDestinations(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load destinations');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('costPerDay.')) {
      const field = name.split('.')[1];
      setFormData({
        ...formData,
        costPerDay: {
          ...formData.costPerDay,
          [field]: value
        }
      });
    } else if (name.startsWith('transportCost.')) {
      const field = name.split('.')[1];
      setFormData({
        ...formData,
        transportCost: {
          ...formData.transportCost,
          [field]: value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const destinationData = {
      ...formData,
      images: formData.images.split(',').map(img => img.trim()).filter(img => img),
      popularActivities: formData.popularActivities.split(',').map(act => act.trim()).filter(act => act),
      costPerDay: {
        budget: Number(formData.costPerDay.budget),
        midRange: Number(formData.costPerDay.midRange),
        luxury: Number(formData.costPerDay.luxury)
      },
      rating: Number(formData.rating),
      transportCost: {
        fromDelhi: formData.transportCost.fromDelhi ? Number(formData.transportCost.fromDelhi) : undefined,
        fromMumbai: formData.transportCost.fromMumbai ? Number(formData.transportCost.fromMumbai) : undefined,
        fromBangalore: formData.transportCost.fromBangalore ? Number(formData.transportCost.fromBangalore) : undefined
      }
    };

    try {
      if (editingDestination) {
        await axios.put(`/api/admin/destinations/${editingDestination._id}`, destinationData);
      } else {
        await axios.post('/api/admin/destinations', destinationData);
      }
      fetchDestinations();
      resetForm();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save destination');
    }
  };

  const handleEdit = (destination) => {
    setEditingDestination(destination);
    setFormData({
      name: destination.name,
      description: destination.description,
      category: destination.category,
      country: destination.country,
      region: destination.region,
      images: destination.images?.join(', ') || '',
      costPerDay: {
        budget: destination.costPerDay.budget.toString(),
        midRange: destination.costPerDay.midRange.toString(),
        luxury: destination.costPerDay.luxury.toString()
      },
      rating: destination.rating.toString(),
      popularActivities: destination.popularActivities?.join(', ') || '',
      bestTimeToVisit: destination.bestTimeToVisit || '',
      transportCost: {
        fromDelhi: destination.transportCost?.fromDelhi?.toString() || '',
        fromMumbai: destination.transportCost?.fromMumbai?.toString() || '',
        fromBangalore: destination.transportCost?.fromBangalore?.toString() || ''
      }
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this destination?')) {
      try {
        await axios.delete(`/api/admin/destinations/${id}`);
        fetchDestinations();
      } catch (err) {
        alert('Failed to delete destination');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      category: '',
      country: '',
      region: '',
      images: '',
      costPerDay: {
        budget: '',
        midRange: '',
        luxury: ''
      },
      rating: '4.0',
      popularActivities: '',
      bestTimeToVisit: '',
      transportCost: {
        fromDelhi: '',
        fromMumbai: '',
        fromBangalore: ''
      }
    });
    setEditingDestination(null);
    setShowForm(false);
  };

  const categories = ['Hill Station', 'Beach', 'Heritage', 'City', 'Adventure', 'Cultural', 'Wildlife'];

  if (loading) return <div className="loading">Loading destinations...</div>;

  return (
    <div className="admin-panel">
      <div className="container">
        <div className="admin-header">
          <h1>🔧 Admin Panel</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
            {showForm ? 'Cancel' : '+ Add Destination'}
          </button>
        </div>

        {error && <div className="error">{error}</div>}

        {showForm && (
          <div className="card admin-form">
            <h2>{editingDestination ? 'Edit Destination' : 'Add New Destination'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Category *</label>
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
                <label>Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="4"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Country *</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Region *</label>
                  <input
                    type="text"
                    name="region"
                    value={formData.region}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Images (comma-separated URLs)</label>
                <input
                  type="text"
                  name="images"
                  value={formData.images}
                  onChange={handleChange}
                  placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Budget Cost/Day (₹) *</label>
                  <input
                    type="number"
                    name="costPerDay.budget"
                    value={formData.costPerDay.budget}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Mid-Range Cost/Day (₹) *</label>
                  <input
                    type="number"
                    name="costPerDay.midRange"
                    value={formData.costPerDay.midRange}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Luxury Cost/Day (₹) *</label>
                  <input
                    type="number"
                    name="costPerDay.luxury"
                    value={formData.costPerDay.luxury}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Rating (0-5)</label>
                  <input
                    type="number"
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                    min="0"
                    max="5"
                    step="0.1"
                  />
                </div>
                <div className="form-group">
                  <label>Best Time to Visit</label>
                  <input
                    type="text"
                    name="bestTimeToVisit"
                    value={formData.bestTimeToVisit}
                    onChange={handleChange}
                    placeholder="e.g., October to March"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Popular Activities (comma-separated)</label>
                <input
                  type="text"
                  name="popularActivities"
                  value={formData.popularActivities}
                  onChange={handleChange}
                  placeholder="e.g., Trekking, Sightseeing, Shopping"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Transport Cost from Delhi (₹)</label>
                  <input
                    type="number"
                    name="transportCost.fromDelhi"
                    value={formData.transportCost.fromDelhi}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Transport Cost from Mumbai (₹)</label>
                  <input
                    type="number"
                    name="transportCost.fromMumbai"
                    value={formData.transportCost.fromMumbai}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Transport Cost from Bangalore (₹)</label>
                  <input
                    type="number"
                    name="transportCost.fromBangalore"
                    value={formData.transportCost.fromBangalore}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingDestination ? 'Update' : 'Create'} Destination
                </button>
                <button type="button" onClick={resetForm} className="btn btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="destinations-list">
          <h2>All Destinations ({destinations.length})</h2>
          <div className="destinations-grid">
            {destinations.map(destination => (
              <div key={destination._id} className="card destination-card">
                {destination.images && destination.images[0] && (
                  <div className="destination-image">
                    <img src={destination.images[0]} alt={destination.name} />
                  </div>
                )}
                <div className="destination-card-content">
                  <h3>{destination.name}</h3>
                  <div className="destination-badges">
                    <span className="badge">{destination.category}</span>
                    <span className="badge">⭐ {destination.rating}</span>
                  </div>
                  <p className="destination-location">{destination.region}, {destination.country}</p>
                  <div className="destination-actions">
                    <button onClick={() => handleEdit(destination)} className="btn btn-primary btn-sm">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(destination._id)} className="btn btn-danger btn-sm">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;

