import React from "react";
import AnimatedSection from "./AnimatedSection";

const projects = [
  {
    id: 1,
    title: "Road Accident Dashboard Analysis",
    desc: "Built an interactive Excel dashboard to analyze hospital patient data, including wait time, admissions, and satisfaction score using Pivot Tables, Charts, and KPI cards.",
    img: "/assets/RADA.png",
    tags: ["Excel", "Data Analysis", "Pivot Tables", "Data Visualization"],
    links: {
      github: "#",
      live: "#"
    }
  },
  {
    id: 3,
    title: "MOBILE SALES DASHBOARD",
    desc: "Created a business insights dashboard using Power BI to visualize KPIs, revenue performance, and customer insights.",
    img: "/assets/MSD.png",
    tags: ["Power BI", "Data Visualization", "Business Intelligence"],
    links: {
      github: "#",
      live: "#"
    }
  }
];

export default function Projects() {
  return (
    <AnimatedSection id="projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((p) => (
          <div key={p.id} className="project-card">
            <img src={p.img} alt={p.title} />
            <div className="project-info">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>

              {/* Tech Tags */}
              <div className="project-tags">
                {p.tags.map((tag, i) => (
                  <span key={i} className="tag">{tag}</span>
                ))}
              </div>

              {/* Links */}
              <div className="project-links">
                <a href={p.links.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={p.links.live} target="_blank" rel="noreferrer" className="primary">
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
