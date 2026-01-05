import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      period: 'June 2024 - April 2025',
      role: 'Social Media Manager',
      company: 'Digital Growup Partner',
      location: 'Srilanka, Vavuniya',
      description: 'Managing high-performing social media campaigns, creative graphic design, and video editing.'
    },
    {
      period: 'January 2023 - May 2024',
      role: 'Graphic Designer & Video Editor',
      company: 'REDSHIFT ONLINE',
      location: 'Srilanka, Vavuniya',
      description: 'Focused on creating impactful visual content and video productions.'
    },
    {
      period: 'January 2021 - December 2022',
      role: 'Graphic Designer',
      company: 'AUSTRIYA PRINTING PVT',
      location: 'Srilanka, Vavuniya',
      description: 'Professional graphic design for printing and digital media.'
    }
  ];

  return (
    <section id="experience" className="experience section-padding">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item glass">
              <div className="timeline-dot"></div>
              <div className="timeline-date">{exp.period}</div>
              <h3 className="timeline-role">{exp.role}</h3>
              <h4 className="timeline-company">{exp.company} | {exp.location}</h4>
              <p className="timeline-desc">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
