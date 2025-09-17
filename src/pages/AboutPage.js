import React from 'react';
import './Aboutpage.css';

const AboutPage = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>About AutoEvolution</h1>
        <p>Driving passion, one story at a time.</p>
      </div>

      <div className="about-section">
        <h2>Our Mission</h2>
        <p>
          We are dedicated to celebrating the rich history and incredible engineering behind the world's most iconic automobiles. From the first sputtering engines to the silent hum of electric hypercars, we aim to provide an engaging and beautiful journey through automotive history for enthusiasts and newcomers alike.
        </p>
      </div>

      <div className="about-section team-section">
        <h2>Meet the Team</h2>
        <div className="team-cards">
          <div className="team-card">
            <img src="https://i.pravatar.cc/150?img=68" alt="Team Member 1" />
            <h3>Alex Doe</h3>
            <p>Lead Developer</p>
          </div>
          <div className="team-card">
            <img src="https://i.pravatar.cc/150?img=47" alt="Team Member 2" />
            <h3>Jane Smith</h3>
            <p>UI/UX Designer</p>
          </div>
          <div className="team-card">
            <img src="https://i.pravatar.cc/150?img=32" alt="Team Member 3" />
            <h3>Sam Wilson</h3>
            <p>Content Researcher</p>
          </div>
        </div>
      </div>

      <div className="about-section contact-section">
        <h2>Get in Touch</h2>
        <p>Have a question or a suggestion? We'd love to hear from you.</p>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="6" required></textarea>
          <button type="submit" className="submit-button">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default AboutPage;