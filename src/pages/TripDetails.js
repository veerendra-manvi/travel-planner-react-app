import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaEdit, FaTrash } from 'react-icons/fa';
import ActivityForm from '../components/ActivityForm';
import Checklist from '../components/Checklist';
import {
  getTripById,
  addActivity,
  deleteActivity,
  updateActivity,
  addChecklistItem,
  toggleChecklistItem,
  deleteChecklistItem,
} from '../utils/localStorage';
import './TripDetails.css';

const TripDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [showActivityForm, setShowActivityForm] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);

  useEffect(() => {
    loadTrip();
  }, [id]);

  const loadTrip = () => {
    const tripData = getTripById(id);
    if (tripData) {
      setTrip(tripData);
    } else {
      navigate('/dashboard');
    }
  };

  const handleAddActivity = (activityData) => {
    if (editingActivity) {
      updateActivity(parseInt(id), editingActivity.id, activityData);
      setEditingActivity(null);
    } else {
      addActivity(parseInt(id), activityData);
    }
    loadTrip();
  };

  const handleDeleteActivity = (activityId) => {
    if (window.confirm('Are you sure you want to delete this activity?')) {
      deleteActivity(parseInt(id), activityId);
      loadTrip();
    }
  };

  const handleAddChecklistItem = (item) => {
    addChecklistItem(parseInt(id), item);
    loadTrip();
  };

  const handleToggleChecklistItem = (itemId) => {
    toggleChecklistItem(parseInt(id), itemId);
    loadTrip();
  };

  const handleDeleteChecklistItem = (itemId) => {
    deleteChecklistItem(parseInt(id), itemId);
    loadTrip();
  };

  if (!trip) {
    return <div className="loading">Loading...</div>;
  }

  const startDate = new Date(trip.startDate).toLocaleDateString();
  const endDate = new Date(trip.endDate).toLocaleDateString();
  const activities = trip.activities || [];
  const checklist = trip.checklist || [];

  // Group activities by day
  const activitiesByDay = {};
  activities.forEach((activity) => {
    if (!activitiesByDay[activity.day]) {
      activitiesByDay[activity.day] = [];
    }
    activitiesByDay[activity.day].push(activity);
  });

  const sortedDays = Object.keys(activitiesByDay).sort((a, b) => a - b);

  return (
    <div className="trip-details">
      <div className="trip-details-container">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          <FaArrowLeft /> Back to Trips
        </button>

        {/* Trip Header */}
        <div className="trip-header">
          <div className="trip-header-content">
            <h1>{trip.tripName}</h1>
            <div className="trip-meta">
              <span className="meta-item">📍 {trip.destination}</span>
              <span className="meta-item">📅 {startDate} to {endDate}</span>
              <span className="meta-item">💰 ${trip.budget}</span>
            </div>
          </div>
        </div>

        <div className="trip-content">
          {/* Itinerary Section */}
          <section className="itinerary-section">
            <div className="section-header">
              <h2>Itinerary</h2>
              <button
                className="add-activity-btn"
                onClick={() => {
                  setEditingActivity(null);
                  setShowActivityForm(true);
                }}
              >
                + Add Activity
              </button>
            </div>

            {sortedDays.length === 0 ? (
              <div className="empty-activities">
                <p>No activities planned yet. Add one to get started!</p>
              </div>
            ) : (
              <div className="activities-list">
                {sortedDays.map((day) => (
                  <div key={day} className="day-group">
                    <h3 className="day-title">Day {day}</h3>
                    <div className="activities">
                      {activitiesByDay[day].map((activity) => (
                        <div key={activity.id} className="activity-item">
                          <div className="activity-content">
                            <h4>{activity.activity}</h4>
                            {activity.location && (
                              <p className="activity-location">📍 {activity.location}</p>
                            )}
                            {activity.notes && (
                              <p className="activity-notes">{activity.notes}</p>
                            )}
                          </div>
                          <div className="activity-actions">
                            <button
                              className="edit-activity-btn"
                              onClick={() => {
                                setEditingActivity(activity);
                                setShowActivityForm(true);
                              }}
                              title="Edit activity"
                            >
                              <FaEdit />
                            </button>
                            <button
                              className="delete-activity-btn"
                              onClick={() => handleDeleteActivity(activity.id)}
                              title="Delete activity"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Checklist Section */}
          <section className="checklist-section">
            <Checklist
              items={checklist}
              onAddItem={handleAddChecklistItem}
              onToggleItem={handleToggleChecklistItem}
              onDeleteItem={handleDeleteChecklistItem}
            />
          </section>
        </div>
      </div>

      {showActivityForm && (
        <ActivityForm
          onAddActivity={handleAddActivity}
          onClose={() => {
            setShowActivityForm(false);
            setEditingActivity(null);
          }}
        />
      )}
    </div>
  );
};

export default TripDetails;
