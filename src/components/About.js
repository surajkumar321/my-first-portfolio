import React from "react";

const About = () => {
  return (
    <section id="about">
      <h2>About Me</h2>

      <div className="about-content">
        <div className="about-text">
          <p>
            Hello! I'm a passionate and detail-oriented Data Analyst with a
            strong interest in transforming raw data into meaningful insights.
            I enjoy working with data to identify patterns, trends, and
            solutions that support better decision-making.
          </p>

          <p>
            I have hands-on experience in data cleaning, analysis, and
            visualization using tools like Excel, SQL, and Power BI. I focus on
            analyzing datasets and presenting insights in a clear and
            understandable way.
          </p>

          <p>
            I am always eager to learn new analytics tools and improve my data
            analysis skills to solve real-world business problems using data.
          </p>

          {/* Download CV Button */}
          <a
            href="/assets/my imge.jpg"
            download
            className="cv-button"
          >
            Download CV
          </a>
        </div>
      </div>

      {/* Skills Section */}
      <div className="skills-section">
        <h3>Data Analytics Skills</h3>

        <div className="skills-container">

          <div className="skill-category">
            <ul className="skills-list">
              <li>Excel (Pivot Tables, VLOOKUP, Charts)</li>
              <li>SQL</li>
              <li>Data Cleaning & Data Preparation</li>
              <li>Data Analysis & Reporting</li>
              <li>Power BI (Dashboards)</li>
              <li>Python (Basics - Pandas / NumPy)</li>
              <li>Data Visualization</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;