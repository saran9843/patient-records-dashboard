import React, { useState, useEffect } from 'react';
import PatientCard from '../components/PatientCard';

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // New state for form inputs
  const [newPatient, setNewPatient] = useState({
    name: '',
    age: '',
    contact: '',
  });

  useEffect(() => {
    fetch('/patients.json') // or API URL
      .then(res => res.json())
      .then(data => {
        setPatients(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewPatient({ ...newPatient, [name]: value });
  };

  // Add new patient to list
  const handleAddPatient = (e) => {
    e.preventDefault();
    if (!newPatient.name || !newPatient.age || !newPatient.contact) {
      alert("Please fill all fields");
      return;
    }

    const newEntry = {
      id: patients.length + 1, // auto-generate ID
      ...newPatient,
    };

    setPatients([...patients, newEntry]);
    setNewPatient({ name: '', age: '', contact: '' }); // reset form
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div style={{ padding: "1rem" }}>
      {/* Search Box */}
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ marginBottom: "1rem", padding: "0.5rem", width: "100%" }}
      />

      {/* Add Patient Form */}
      <form onSubmit={handleAddPatient} style={{ marginBottom: "2rem" }}>
        <h3>Add New Patient</h3>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={newPatient.name}
          onChange={handleChange}
          style={{ marginRight: "0.5rem", padding: "0.5rem" }}
        />
        <input
          type="text"
          name="age"
          placeholder="Age"
          value={newPatient.age}
          onChange={handleChange}
          style={{ marginRight: "0.5rem", padding: "0.5rem" }}
        />
        <input
          type="text"
          name="contact"
          placeholder="Contact"
          value={newPatient.contact}
          onChange={handleChange}
          style={{ marginRight: "0.5rem", padding: "0.5rem" }}
        />
        <button type="submit" style={{ padding: "0.5rem 1rem", background: "#16a34a", color: "white", border: "none", borderRadius: "4px" }}>
          Add Patient
        </button>
      </form>

      {/* Patients Grid */}
      <div className="patient-grid">
        {filteredPatients.map(p => (
          <PatientCard key={p.id} patient={p} />
        ))}
      </div>
    </div>
  );
};

export default Patients;
