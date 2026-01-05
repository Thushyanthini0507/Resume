import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'HTML', level: 'Experienced' },
        { name: 'CSS', level: 'Experienced' },
        { name: 'JavaScript', level: 'Skillful' },
        { name: 'React', level: 'Skillful' }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 'Skillful' },
        { name: 'Express', level: 'Skillful' },
        { name: 'Mongo DB', level: 'Skillful' }
      ]
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git & GitHub', level: 'Experienced' },
        { name: 'Postman', level: 'Experienced' },
        { name: 'Graphic Design', level: 'Expert' },
        { name: 'Video Editing', level: 'Expert' }
      ]
    },
    {
      title: 'Languages',
      skills: [
        { name: 'Tamil', level: 'Native' },
        { name: 'English', level: 'Professional' }
      ]
    },
    {
      title: 'Soft Skills',
      skills: [
        { name: 'Problem Solving', level: 'Expert' },
        { name: 'Team Leadership', level: 'Skillful' },
        { name: 'Communication', level: 'Expert' },
        { name: 'Time Management', level: 'Skillful' }
      ]
    }
  ];

  return (
    <section id="skills" className="skills section-padding">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-category glass">
              <h3 className="category-title">{category.title}</h3>
              <div className="skill-list">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-item">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
