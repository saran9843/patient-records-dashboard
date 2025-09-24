import React from 'react';
import { Link } from 'react-router-dom';
import'../styles/patient.css'

const Header = () => (
  <header className="header">
    <h1>Jarurat Care</h1>
    <nav>
      <Link to="/">Home</Link>
      <Link to="/patients">Patients</Link>
      <Link to="/about">About</Link>
    </nav>
  </header>
);

export default Header;
