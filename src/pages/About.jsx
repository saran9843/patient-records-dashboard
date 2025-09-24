import React from "react";
import { FaBullseye, FaEye, FaHandsHelping, FaCheckCircle } from "react-icons/fa";
import '../styles/about.css';

const About = () => {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <h1>About Jarurat Care</h1>
        <p>
          Jarurat Care is a modern patient management system designed for healthcare professionals.
          It simplifies how clinics and hospitals handle patient records efficiently and securely.
        </p>
      </section>

      {/* Feature Cards Section */}
      <section className="about-feature-cards">
        <div className="about-feature-card">
          <FaBullseye />
          <h2>Our Mission</h2>
          <p>Simplify patient management and improve healthcare efficiency.</p>
        </div>
        <div className="about-feature-card">
          <FaEye />
          <h2>Our Vision</h2>
          <p>A world where patient records are easily accessible and secure.</p>
        </div>
        <div className="about-feature-card">
          <FaHandsHelping />
          <h2>Why Choose Us</h2>
          <p>Intuitive interface, responsive design, and fast access to data.</p>
        </div>
        <div className="about-feature-card">
          <FaCheckCircle />
          <h2>Trusted & Secure</h2>
          <p>Patient data is managed safely and reliably across all devices.</p>
        </div>
      </section>

    </div>
  );
};

export default About;
