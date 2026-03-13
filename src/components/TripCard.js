import React from 'react';
import { Link } from 'react-router-dom';
import { FaTrash, FaEye, FaMapMarkerAlt, FaCalendar, FaDollarSign } from 'react-icons/fa';
import './TripCard.css';

const TripCard = ({ trip, onDelete }) => {
  const startDate = new Date(trip.startDate).toLocaleDateString();
  const endDate = new Date(trip.endDate).toLocaleDateString();

  return (
    <div className="trip-card">
      <div className="trip-card-header">
        <h3>{trip.tripName}</h3>
        <button className="delete-btn" onClick={() => onDelete(trip.id)} title="Delete trip">
          <FaTrash />
        </button>
      </div>

      <div className="trip-card-body">
        <div className="trip-info">
          <FaMapMarkerAlt className="icon" />
          <span>{trip.destination}</span>
        </div>

        <div className="trip-info">
          <FaCalendar className="icon" />
          <span>{startDate} to {endDate}</span>
        </div>

        <div className="trip-info">
          <FaDollarSign className="icon" />
          <span>${trip.budget}</span>
        </div>
      </div>

      <div className="trip-card-footer">
        <Link to={`/trip/${trip.id}`} className="view-btn">
          <FaEye /> View Details
        </Link>
      </div>
    </div>
  );
};

export default TripCard;
