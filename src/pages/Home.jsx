import React from "react";
import { FaSearch, FaUserMd, FaShieldAlt, FaMobileAlt } from "react-icons/fa";
import '../styles/Home.css'; // Make sure this path is correct

const Home = () => {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <h1>Welcome to Jarurat Care</h1>
        <p>
          A modern dashboard to manage and track patient records efficiently. 
          Quick, secure, and user-friendly.
        </p>
        <button>Get Started</button>
      </section>

      {/* Feature Cards Section */}
      <section className="feature-cards">
        <div className="feature-card">
          <FaSearch />
          <h2>Fast Search</h2>
          <p>Quickly find patients using our smart search system.</p>
        </div>
        <div className="feature-card">
          <FaUserMd />
          <h2>Detailed Records</h2>
          <p>View complete patient information in a clean layout.</p>
        </div>
        <div className="feature-card">
          <FaMobileAlt />
          <h2>Responsive Design</h2>
          <p>Works perfectly on mobile and desktop devices.</p>
        </div>
        <div className="feature-card">
          <FaShieldAlt />
          <h2>Secure & Reliable</h2>
          <p>Patient data is safe, reliable, and easy to access.</p>
        </div>
      </section>

    </div>
  );
};

export default Home;
