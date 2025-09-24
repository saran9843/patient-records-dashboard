import React from 'react';
import'../styles/patient.css'


const PatientModal = ({ patient, onClose }) => (
  <div className="modal">
    <div className="modal-content">
      <h2>{patient.name}</h2>
      <p>Age: {patient.age}</p>
      <p>Contact: {patient.contact}</p>
      <button onClick={onClose}>Close</button>
    </div>
  </div>
);

export default PatientModal;
