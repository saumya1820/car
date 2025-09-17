import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css'; // This CSS will style the hero and the new sections

const HomePage = () => {
  return (
    <div className="autodealer-homepage">
      {/* Hero Section - Dribbble visual style, AutoEvolution content */}
      <section className="hero-section-dealer">
        <div className="hero-overlay-dealer"></div>
        <div className="hero-content-dealer">
          <h1>Journey through the remarkable evolution of automobiles</h1>
          <p>
            From the first horseless carriages to the cutting-edge electric vehicles,
            explore the innovations that shaped our world.
          </p>
          <Link to="/eras" className="explore-button">Explore the Eras</Link>
        </div>
        {/* The search-filter-box is REMOVED from here */}
      </section>

      {/* NEW SECTION - Key Milestones (from original design) placed right after hero */}
      <section className="milestones-section-integrated">
        <h2>Key milestones in automobile history</h2>
        <div className="milestones-grid-integrated">
          <div className="milestone-item-integrated">
            <span className="milestone-icon-integrated">
              <img src="https://api.iconify.design/ion:car.svg?color=%238a8a8a" alt="Car icon" />
            </span>
            <h3>Birth of the automobile</h3>
            <p>From the first patent to mass production.</p>
          </div>
          <div className="milestone-item-integrated">
            <span className="milestone-icon-integrated">
              <img src="https://api.iconify.design/ion:battery-charging.svg?color=%238a8a8a" alt="Battery icon" />
            </span>
            <h3>Electric vehicle revolution</h3>
            <p>The dawn of sustainable transport.</p>
          </div>
          <div className="milestone-item-integrated">
            <span className="milestone-icon-integrated">
              <img src="https://api.iconify.design/ion:sparkles.svg?color=%238a8a8a" alt="Sparkles icon" />
            </span>
            <h3>Autonomous driving technology</h3>
            <p>The future of intelligent mobility.</p>
          </div>
        </div>
        <Link to="/eras" className="discover-more-button">Discover more milestones</Link>
      </section>

      {/* --- Other sections from the Automobile Evolution design can follow here --- */}
      {/* Feature Section 1: Image + Text (from original design) */}
      <section className="feature-section-1">
        <div className="feature-content-1">
          <div className="text-block">
            <h2>The story of innovation, craftsmanship, and ambition.</h2>
            <p>
              Dive deep into the pivotal moments and groundbreaking technologies that
              transformed the way we travel. Discover how visionaries and engineers
              pushed the boundaries of what was possible, creating not just vehicles,
              but cultural icons.
            </p>
            <Link to="/iconic-cars" className="learn-more-button">View Iconic Cars</Link>
          </div>
          <div className="image-block">
            <img src="https://images.unsplash.com/photo-1544717305-ad2d1645e065?auto=format&fit=crop&w=800&q=80" alt="People collaborating" />
          </div>
        </div>
      </section>

      {/* Why it Matters Section (Dark Background) */}
      <section className="why-it-matters-section">
        <div className="why-it-matters-content">
          <div className="text-column">
            <h3>Why understanding automobile evolution matters</h3>
            <ul>
              <li>
                <strong>Historical Impact:</strong> How cars shaped societies and economies.
              </li>
              <li>
                <strong>Technological Progress:</strong> Innovations that transcended the auto industry.
              </li>
              <li>
                <strong>Cultural Significance:</strong> Vehicles as symbols of eras and aspirations.
              </li>
            </ul>
          </div>
          <div className="image-column">
            <img src="https://images.unsplash.com/photo-1544717305-ad2d1645e065?auto=format&fit=crop&w=800&q=80" alt="People chatting" />
          </div>
        </div>
      </section>

      {/* Impact Grid Section (Dark Background) */}
      <section className="impact-grid-section">
        <div className="impact-grid-container">
          <div className="impact-item">
            <img src="https://images.unsplash.com/photo-1584284534438-fb36a49c9103?auto=format&fit=crop&w=400&q=80" alt="Futuristic city" />
            <h3>Technological Unraveling</h3>
            <p>Explore how breakthroughs in automotive engineering led to wider technological advancements.</p>
          </div>
          <div className="impact-item">
            <img src="https://images.unsplash.com/photo-1563299799-b1d5d2c2c0a9?auto=format&fit=crop&w=400&q=80" alt="Wind farm" />
            <h3>Sustainable Transitions</h3>
            <p>Understand the shift towards greener, more sustainable mobility solutions and their global impact.</p>
          </div>
          <div className="impact-item">
            <img src="https://images.unsplash.com/photo-1542475713-33e5c9b74075?auto=format&fit=crop&w=400&q=80" alt="Electric car charging" />
            <h3>Future Mobility Paradigms</h3>
            <p>Peek into the future of automotive design, connectivity, and autonomous driving.</p>
          </div>
        </div>
      </section>

      {/* Expert Insights Section */}
      <section className="expert-insights-section">
        <h2>Expert insights</h2>
        <p className="section-subtitle">Read what industry leaders and historians say about automotive evolution.</p>
        <div className="insights-grid">
          <div className="insight-card">
            <p>"The automobile is more than just transport; it's a mirror reflecting our progress, culture, and dreams."</p>
            <span>— Dr. Eleanor Vance, Automotive Historian</span>
            <div className="insight-meta">
              <span className="platform-icon">
                {/* <img src="https://api.iconify.design/simple-icons:twitter.svg?color=%238a8a8a" alt="Twitter icon" /> */}
                <span>Twitter</span>
              </span>
              <span>@DrVance_Auto</span>
            </div>
          </div>
          <div className="insight-card">
            <p>"From horsepower to kilowatts, the journey of the car defines human ingenuity in motion."</p>
            <span>— Prof. Marcus Chen, Engineering Lead</span>
            <div className="insight-meta">
              <span className="platform-icon">
                {/* <img src="https://api.iconify.design/simple-icons:linkedin.svg?color=%238a8a8a" alt="LinkedIn icon" /> */}
                <span>LinkedIn</span>
              </span>
              <span>@ProfChen_EV</span>
            </div>
          </div>
          <div className="insight-card">
            <p>"Autonomous vehicles aren't just about convenience; they're about redefining urban landscapes and connectivity."</p>
            <span>— Ms. Lena Khan, Tech Innovator</span>
            <div className="insight-meta">
              <span className="platform-icon">
                {/* <img src="https://api.iconify.design/simple-icons:medium.svg?color=%238a8a8a" alt="Medium icon" /> */}
                <span>Medium</span>
              </span>
              <span>@LenaKhan_Future</span>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action (CTA) Section */}
      <section className="cta-section">
        <h2>Start your automotive journey</h2>
        <Link to="/eras" className="start-journey-button">Explore Eras Now</Link>
      </section>

      {/* Footer Section (Placeholder - You'll replace with your Footer component) */}
      <footer className="homepage-footer">
        <p>&copy; 2023 AutoEvolution. All rights reserved.</p>
        {/* Add more footer links/content here */}
      </footer>
    </div>
  );
};

export default HomePage;