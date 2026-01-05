import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero section-padding">
      <div className="container hero-container">
        <div className="hero-content">
          <h2 className="hero-subtitle">Hello, I'm</h2>
          <h1 className="hero-title gradient-text">Thushyanthini Rajakulasingam</h1>
          <h3 className="hero-role">Developer Intern & Social Media Manager</h3>
          <p className="hero-description">
            Full-Stack Developer with hands-on experience as a Social Media Manager. 
            Skilled in creative graphic design, video editing, and managing high-performing social media campaigns. 
            Strong expertise in modern web technologies, RESTful APIs, and database management.
          </p>
          <div className="hero-btns">
            <a href="#contact" className="btn btn-primary">Get In Touch</a>
            <a href="#experience" className="btn btn-outline">View Experience</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
