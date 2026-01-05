import React from 'react';
import './Education.css';

const Education = () => {
  const education = [
    {
      year: '2025 - 2025',
      degree: 'MERN Stack Course',
      institution: 'UKI Vavuniya Srilanka, Vavuniya'
    },
    {
      year: '2025 - Now',
      degree: 'BSc Computer Science',
      institution: 'Beeta Campus Vavuniya Srilanka, Vavuniya'
    },
    {
      year: '2025 - Now',
      degree: 'Diploma in English',
      institution: 'Royal Academy / Srilanka, Vavuniya'
    },
    {
      year: '2020 - 2025',
      degree: 'IT (NVQ4)',
      institution: 'VTA Srilanka, Vavuniya'
    }
  ];

  return (
    <section id="education" className="education section-padding">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="edu-grid">
          {education.map((edu, idx) => (
            <div key={idx} className="edu-card glass">
              <div className="edu-year">{edu.year}</div>
              <h3 className="edu-degree">{edu.degree}</h3>
              <p className="edu-inst">{edu.institution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
