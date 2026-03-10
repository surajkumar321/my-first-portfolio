import React from "react";
import AnimatedSection from "./AnimatedSection";

const educationData = [
  {
    degree: "B.Tech in Computer Science Engineering (CSE)",
    university: "Global Institute of Technology & Management, Gurugram University",
    years: "2022 - 2026",
    description:
      "Currently pursuing B.Tech in Computer Science Engineering with focus on programming, data analysis, and modern web technologies."
  },
  {
    degree: "12th Standard (Science)",
    university: "Sarvajanic Inter College Daser Bhoopatpur, Prayagraj",
    years: "2020 - 2021",
    description:
      "Completed Higher Secondary Education with a strong academic background in science subjects and analytical thinking."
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
              <span className="muted">
                {edu.years} • {edu.university}
              </span>
              <p>{edu.description}</p>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}