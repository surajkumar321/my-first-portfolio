import React from "react";
import { Typewriter } from "react-simple-typewriter";
import {
  FaLinkedin,
  FaInstagram,
  FaTwitter,
  FaWhatsapp,
} from "react-icons/fa";

const Home = () => {
  return (
    <section className="home" id="home">
      <div className="home-content">

        {/* Left Side Content */}
        <div className="home-text">
          <h1>
            Hi, It's <span className="highlight">Suraj</span>
          </h1>

          <h2>
            I'm a{" "}
            <span className="typing">
              <Typewriter
                words={[
                  "Data Analyst",
                  "Data Visualization Enthusiast",
                  "SQL & Excel Specialist"
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </h2>

          <p>
            Passionate Data Analyst skilled in analyzing and interpreting data
            to generate meaningful insights. Experienced with tools like Excel,
            SQL, and Power BI for data analysis, visualization, and reporting.
            I enjoy transforming raw data into valuable information that helps
            businesses make better decisions.
          </p>

          {/* Social Links */}
          <div className="social-icons">
            <a href="https://www.linkedin.com/in/suraj-kumar-a30bb6257/">
              <FaLinkedin />
            </a>
            <a href="https://www.instagram.com/surajkumar14886/">
              <FaInstagram />
            </a>
            <a href="https://x.com/Suraj18771324">
              <FaTwitter />
            </a>
            <a href="https://wa.me/919198829569">
              <FaWhatsapp />
            </a>
          </div>

          {/* Buttons */}
          <div className="home-buttons">
            <a href="#contact" className="btn hire">Hire Me</a>
            <a href="#contact" className="btn contact">Contact</a>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="home-image">
          <img src="/assets/my imge.jpg" alt="Suraj Kumar" />
        </div>

      </div>
    </section>
  );
};

export default Home;