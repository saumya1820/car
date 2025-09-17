import React from 'react';
import { Link } from 'react-router-dom';
import { eras, carData } from '../data/carData.js';
import './Eraspage.css';

const ErasPage = () => {
  return (
    <div className="eras-container">
      <div className="eras-hero">
        <h1>The Eras of the Automobile</h1>
        <p>A chronological journey through automotive evolution.</p>
      </div>
      
      <div className="timeline">
        {eras.map((era) => {
          // Find all cars that belong to the current era
          const carsInEra = carData.filter((car) => car.eraId === era.id);

          return (
            <section key={era.id} className="era-section">
              <div className="era-info">
                <span className="era-year-range">{era.yearRange}</span>
                <h2>{era.name}</h2>
                <p>{era.description}</p>
              </div>
              <div className="car-carousel-container">
                <div className="car-carousel">
                  {carsInEra.map((car) => (
                    <Link to={`/car/${car.slug}`} key={car.id} className="car-card">
                      <img src={car.heroImage} alt={car.name} />
                      <div className="car-card-info">
                        <h3>{car.name}</h3>
                        <p>{car.year}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default ErasPage;