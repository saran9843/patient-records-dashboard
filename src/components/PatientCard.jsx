import React, { useState } from 'react';
import PatientModal from './PatientModal';
import'../styles/patient.css'


const PatientCard = ({ patient }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="patient-card">
      <h3>{patient.name}</h3>
      <p>Age: {patient.age}</p>
      <p>Contact: {patient.contact}</p>
      <button onClick={() => setShowModal(true)}>View Details</button>
      {showModal && <PatientModal patient={patient} onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default PatientCard;
