import React, { useState } from "react";
import "./Complaint.css";

function Complaint() {

  const [formData, setFormData] = useState({
    issue: "",
    location: "",
    description: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Create complaint object
    const newComplaint = {
      id: Date.now(), // unique id
      issue: formData.issue,
      location: formData.location,
      description: formData.description,
      status: "Pending",
      date: new Date().toLocaleString()
    };

    // Get existing complaints
    const existingComplaints =
      JSON.parse(localStorage.getItem("complaints")) || [];

    // Add new complaint
    const updatedComplaints = [...existingComplaints, newComplaint];

    // Save back to localStorage
    localStorage.setItem("complaints", JSON.stringify(updatedComplaints));

    setSubmitted(true);

    // Reset form
    setFormData({
      issue: "",
      location: "",
      description: ""
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="complaint-page">
      <h1>Raise a Complaint</h1>
      <p className="subtitle">
        Help us improve the city by reporting problems in your area.
      </p>

      <div className="complaint-container">
        <form onSubmit={handleSubmit} className="complaint-form">

          <label>Issue Type</label>
          <select
            name="issue"
            value={formData.issue}
            onChange={handleChange}
            required
          >
            <option value="">Select Issue</option>
            <option>Broken Street Light</option>
            <option>Road Damage</option>
            <option>Water Leakage</option>
            <option>Garbage Collection</option>
            <option>Electricity Issue</option>
          </select>

          <label>Location</label>
          <input
            type="text"
            name="location"
            placeholder="Enter location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Describe the issue..."
            value={formData.description}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Submit Complaint</button>

          {submitted && (
            <p className="success">
              ✅ Complaint submitted successfully!
            </p>
          )}

        </form>
      </div>
    </div>
  );
}

export default Complaint;