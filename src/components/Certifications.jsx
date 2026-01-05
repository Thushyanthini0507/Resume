import React from 'react';
import './Certifications.css';

const Certifications = () => {
  const certifications = [
    {
      title: 'MERN Stack Development',
      issuer: 'Uki Coding School',
      year: '2025',
      description: 'Intensive bootcamp focusing on MongoDB, Express.js, React, and Node.js.'
    },
    {
      title: 'IT NVQ Level 4',
      issuer: 'VTA Sri Lanka',
      year: '2020 - 2025',
      description: 'National Vocational Qualification in Information Technology.'
    },
    {
      title: 'Diploma in English',
      issuer: 'Royal Academy',
      year: '2025 - Present',
      description: 'Advanced diploma focusing on professional communication and grammar.'
    }
  ];

  return (
    <section id="certifications" className="certifications section-padding">
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        <div className="cert-grid">
          {certifications.map((cert, idx) => (
            <div key={idx} className="cert-card glass">
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer} | {cert.year}</p>
              <p className="cert-desc">{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
