import React from 'react';
import { Link } from 'react-router-dom';
import { carData } from '../data/carData';
import './IconicCarsPage.css';

const IconicCarsPage = () => {
  return (
    <div className="new-gallery-page">
      {/* Hero Section with Video Background */}
      <section className="gallery-hero">
        {/* Video Background */}
        <video className="gallery-hero-video" autoPlay loop muted playsInline>
          {/* REPLACE with your actual video source */}
          <source src="https://assets.mixkit.co/videos/preview/mixkit-car-moving-on-a-road-13009-large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="gallery-hero-overlay"></div>
        <div className="gallery-hero-content">
          <h1>Cars for any choice</h1>
          <a href="#car-listings" className="outline-button">Look</a>
        </div>
      </section>

      {/* Car Listings Section */}
      <section id="car-listings" className="car-list-section">
        {carData.map((car, index) => (
          <div key={car.id} className={`car-item ${index % 2 === 0 ? 'layout-a' : 'layout-b'}`}>
            <div className="car-image-container">
              <img src={car.heroImage} alt={car.name} />
            </div>
            <div className="car-text-container">
              <h2>{car.name.toUpperCase()}</h2>
              <p>{car.shortDescription}</p>
              <Link to={`/car/${car.slug}`} className="outline-button">Look</Link>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default IconicCarsPage;