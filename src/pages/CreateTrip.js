import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlane } from 'react-icons/fa';
import { addTrip } from '../utils/localStorage';
import './CreateTrip.css';

const CreateTrip = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    tripName: '',
    destination: '',
    startDate: '',
    endDate: '',
    budget: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.tripName.trim()) {
      newErrors.tripName = 'Trip name is required';
    }
    if (!formData.destination.trim()) {
      newErrors.destination = 'Destination is required';
    }
    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }
    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }
    if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
      newErrors.endDate = 'End date must be after start date';
    }
    if (!formData.budget || formData.budget <= 0) {
      newErrors.budget = 'Budget must be greater than 0';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      const trip = addTrip(formData);
      navigate(`/trip/${trip.id}`);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="create-trip">
      <div className="create-trip-container">
        <div className="form-header">
          <FaPlane className="header-icon" />
          <h1>Create a New Trip</h1>
          <p>Plan your next adventure</p>
        </div>

        <form onSubmit={handleSubmit} className="trip-form">
          <div className="form-group">
            <label htmlFor="tripName">Trip Name *</label>
            <input
              type="text"
              id="tripName"
              name="tripName"
              value={formData.tripName}
              onChange={handleChange}
              placeholder="e.g., Summer Vacation 2024"
              className={errors.tripName ? 'error' : ''}
            />
            {errors.tripName && <span className="error-message">{errors.tripName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="destination">Destination *</label>
            <input
              type="text"
              id="destination"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="e.g., Paris, France"
              className={errors.destination ? 'error' : ''}
            />
            {errors.destination && <span className="error-message">{errors.destination}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="startDate">Start Date *</label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className={errors.startDate ? 'error' : ''}
              />
              {errors.startDate && <span className="error-message">{errors.startDate}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="endDate">End Date *</label>
              <input
                type="date"
                id="endDate"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                className={errors.endDate ? 'error' : ''}
              />
              {errors.endDate && <span className="error-message">{errors.endDate}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="budget">Budget ($) *</label>
            <input
              type="number"
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              placeholder="e.g., 5000"
              min="0"
              step="0.01"
              className={errors.budget ? 'error' : ''}
            />
            {errors.budget && <span className="error-message">{errors.budget}</span>}
          </div>

          <button type="submit" className="submit-btn">
            Create Trip
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTrip;
