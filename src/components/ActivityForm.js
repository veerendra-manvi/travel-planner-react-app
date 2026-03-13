import React, { useState } from 'react';
import { FaPlus, FaTimes } from 'react-icons/fa';
import './ActivityForm.css';

const ActivityForm = ({ onAddActivity, onClose }) => {
  const [formData, setFormData] = useState({
    day: '',
    activity: '',
    location: '',
    notes: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.day && formData.activity) {
      onAddActivity(formData);
      setFormData({ day: '', activity: '', location: '', notes: '' });
      onClose();
    }
  };

  return (
    <div className="activity-form-overlay">
      <div className="activity-form-container">
        <div className="form-header">
          <h2>Add Activity</h2>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="day">Day *</label>
            <input
              type="number"
              id="day"
              name="day"
              min="1"
              value={formData.day}
              onChange={handleChange}
              placeholder="e.g., 1"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="activity">Activity *</label>
            <input
              type="text"
              id="activity"
              name="activity"
              value={formData.activity}
              onChange={handleChange}
              placeholder="e.g., Visit Eiffel Tower"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Paris, France"
            />
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add any additional notes..."
              rows="4"
            />
          </div>

          <button type="submit" className="submit-btn">
            <FaPlus /> Add Activity
          </button>
        </form>
      </div>
    </div>
  );
};

export default ActivityForm;
