import React, { useState } from "react";
import "./Reports.css";

function Reports() {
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
    setSubmitted(true);
    setFormData({
      issue: "",
      location: "",
      description: ""
    });
  };

  return (
    <div className="reports">
      <h1>Report an Issue</h1>
      <p className="subtitle">
        Help us improve the city by reporting problems in your area.
      </p>

      <div className="report-container">

        <form onSubmit={handleSubmit} className="report-form">

          <label>Issue Type</label>
          <select name="issue" value={formData.issue} onChange={handleChange} required>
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

          <button type="submit">Submit Report</button>

          {submitted && <p className="success">✅ Report submitted successfully!</p>}

        </form>

      </div>
    </div>
  );
}

export default Reports;