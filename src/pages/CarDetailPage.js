import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { carData } from '../data/carData';
import './CarDetailPage.css';

const CarDetailPage = () => {
  const { carSlug } = useParams(); // Get the 'carSlug' from the URL

  // Find the car object that matches the slug from the URL
  const car = carData.find((c) => c.slug === carSlug);

  // If no car is found (e.g., bad URL), show a message
  if (!car) {
    return (
      <div className="car-detail-container not-found">
        <h2>Car Not Found</h2>
        <Link to="/iconic-cars">Back to Gallery</Link>
      </div>
    );
  }

  return (
    <div className="car-detail-container">
      <div className="car-hero" style={{ backgroundImage: `url(${car.heroImage})` }}>
        <div className="hero-overlay">
          <h1>{car.name}</h1>
          <p>{car.era}</p>
        </div>
      </div>

      <div className="car-content">
        <div className="car-description">
          <h2>An Automotive Legend</h2>
          <p>{car.description}</p>
        </div>

        <div className="car-specs">
          <h2>Specifications</h2>
          <ul>
            {Object.entries(car.specs).map(([key, value]) => (
              <li key={key}>
                <strong>{key}:</strong> {value}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="car-gallery">
        <h2>Gallery</h2>
        <div className="gallery-grid">
          {car.gallery.map((image, index) => (
            <img key={index} src={image} alt={`${car.name} gallery image ${index + 1}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CarDetailPage;