import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaMapMarkerAlt, FaCalendar, FaClipboardList } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const destinations = [
    {
      id: 1,
      name: 'Paris, France',
      image: '🗼',
      description: 'City of lights and romance',
    },
    {
      id: 2,
      name: 'Tokyo, Japan',
      image: '🗾',
      description: 'Modern meets traditional',
    },
    {
      id: 3,
      name: 'New York, USA',
      image: '🗽',
      description: 'The city that never sleeps',
    },
    {
      id: 4,
      name: 'Sydney, Australia',
      image: '🦘',
      description: 'Adventure and beaches',
    },
    {
      id: 5,
      name: 'Dubai, UAE',
      image: '🏜️',
      description: 'Luxury and innovation',
    },
    {
      id: 6,
      name: 'Barcelona, Spain',
      image: '🏖️',
      description: 'Art and architecture',
    },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Plan Your Perfect Trip</h1>
          <p>Create, organize, and manage your travel adventures with ease</p>
          <Link to="/create" className="cta-button">
            Start Planning <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose TravelPlanner?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <FaMapMarkerAlt className="feature-icon" />
            <h3>Organize Destinations</h3>
            <p>Keep all your travel destinations and details in one place</p>
          </div>
          <div className="feature-card">
            <FaCalendar className="feature-icon" />
            <h3>Plan Itineraries</h3>
            <p>Create detailed day-by-day itineraries for your trips</p>
          </div>
          <div className="feature-card">
            <FaClipboardList className="feature-icon" />
            <h3>Travel Checklist</h3>
            <p>Never forget anything with our comprehensive checklist</p>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="destinations">
        <h2>Featured Destinations</h2>
        <div className="destinations-grid">
          {destinations.map((dest) => (
            <div key={dest.id} className="destination-card">
              <div className="destination-emoji">{dest.image}</div>
              <h3>{dest.name}</h3>
              <p>{dest.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Start Your Adventure?</h2>
        <p>Create your first trip and start planning today</p>
        <Link to="/create" className="cta-button-large">
          Create Your First Trip
        </Link>
      </section>
    </div>
  );
};

export default Home;
