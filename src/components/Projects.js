import React from "react";
import AnimatedSection from "./AnimatedSection";

const projects = [
  {
    id: 1,
    title: "E-Commerce Store",
    desc: "A full-stack MERN e-commerce app with cart, checkout, and payments.",
    img: "/assets/project1.png",
    tags: ["React", "Node", "MongoDB", "Stripe"],
    links: {
      github: "https://github.com/yourname/ecommerce",
      live: "https://ecommerce-demo.vercel.app"
    }
  },
  {
    id: 2,
    title: "Portfolio Website",
    desc: "Personal portfolio built with React and framer-motion.",
    img: "/assets/project2.png",
    tags: ["React", "CSS", "Framer Motion"],
    links: {
      github: "https://github.com/yourname/portfolio",
      live: "https://yourname.vercel.app"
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
