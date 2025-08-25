import React from 'react';
import AnimatedSection from './AnimatedSection';

const educationData = [
  {
    degree: 'Bachelor of Science in Computer Science',
    university: 'University of Technology',
    years: '2018 - 2022',
    description: 'Graduated with honors, focusing on software engineering, algorithms, and web development.'
  },
  {
    degree: 'Web Development Bootcamp Certificate',
    university: 'Code Academy',
    years: '2021',
    description: 'An intensive 6-month program covering the MERN stack and modern web development practices.'
  },
  {
    degree: 'High School Diploma (Science)',
    university: 'Central Senior Secondary School',
    years: '2016 - 2018',
    description: 'Completed Higher Secondary with Physics, Chemistry, and Mathematics. Built a strong foundation in analytical thinking.'
  },
  {
    degree: 'UI/UX Design Specialization',
    university: 'Coursera Online',
    years: '2023',
    description: 'Focused on modern UI/UX principles, design systems, and Figma prototyping for web and mobile applications.'
  }
];

export default function Education() {
  return (
    <AnimatedSection id="education" className="section">
      <div className="container">
        <h2>Education</h2>
        <div className="timeline">
          {educationData.map((edu, index) => (
            <div key={index} className="timelineItem">
              <h3>{edu.degree}</h3>
              <span className="muted">{edu.years} • {edu.university}</span>
              <p>{edu.description}</p>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
