import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlus, FaSearch } from 'react-icons/fa';
import TripCard from '../components/TripCard';
import { getTrips, deleteTrip } from '../utils/localStorage';
import './Dashboard.css';

const Dashboard = () => {
  const [trips, setTrips] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredTrips, setFilteredTrips] = useState([]);

  useEffect(() => {
    loadTrips();
  }, []);

  useEffect(() => {
    filterTrips();
  }, [trips, searchTerm]);

  const loadTrips = () => {
    const allTrips = getTrips();
    setTrips(allTrips);
  };

  const filterTrips = () => {
    const filtered = trips.filter(
      (trip) =>
        trip.tripName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.destination.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredTrips(filtered);
  };

  const handleDeleteTrip = (id) => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      deleteTrip(id);
      loadTrips();
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h1>My Trips</h1>
            <p>Manage and organize all your travel plans</p>
          </div>
          <Link to="/create" className="create-btn">
            <FaPlus /> New Trip
          </Link>
        </div>

        <div className="search-container">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search trips by name or destination..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {filteredTrips.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">✈️</div>
            <h2>
              {trips.length === 0 ? 'No trips yet' : 'No trips found'}
            </h2>
            <p>
              {trips.length === 0
                ? 'Start planning your first adventure!'
                : 'Try adjusting your search terms'}
            </p>
            {trips.length === 0 && (
              <Link to="/create" className="empty-cta">
                Create Your First Trip
              </Link>
            )}
          </div>
        ) : (
          <div className="trips-grid">
            {filteredTrips.map((trip) => (
              <TripCard
                key={trip.id}
                trip={trip}
                onDelete={handleDeleteTrip}
              />
            ))}
          </div>
        )}

        {filteredTrips.length > 0 && (
          <div className="trips-summary">
            <p>Showing {filteredTrips.length} of {trips.length} trips</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
