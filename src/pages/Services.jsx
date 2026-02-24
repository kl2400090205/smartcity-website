import React, { useState } from "react";
import "./Services.css";

function Services() {
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const openModal = (service) => {
    setSelectedService(service);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Your complaint for ${selectedService} has been submitted successfully!`);
    setShowModal(false);
  };

  return (
    <div className="services">
      <h1>Smart City Public Services</h1>
      <p className="subtitle">
        Access essential city services and report issues easily.
      </p>

      <div className="services-grid">

        <div className="service-card">
          <h3>🚰 Water Supply</h3>
          <p>Supply Timings: 5:30 AM – 9:00 AM</p>
          <button onClick={() => openModal("Water Supply")}>
            Report Water Issue
          </button>
        </div>

        <div className="service-card">
          <h3>💡 Electricity</h3>
          <p>24/7 Power Support Available</p>
          <button onClick={() => openModal("Electricity")}>
            Report Streetlight Issue
          </button>
        </div>

        <div className="service-card">
          <h3>🗑 Waste Management</h3>
          <p>Daily Garbage Collection Services</p>
          <button onClick={() => openModal("Waste Management")}>
            Report Garbage Overflow
          </button>
        </div>

        <div className="service-card">
          <h3>🛣 Roads & Transport</h3>
          <p>Road Repair & Transport Updates</p>
          <button onClick={() => openModal("Roads & Transport")}>
            Report Pothole
          </button>
        </div>

        <div className="service-card">
          <h3>🏥 Public Health</h3>
          <p>Emergency & Medical Support 24/7</p>
          <button onClick={() => openModal("Public Health")}>
            Request Medical Assistance
          </button>
        </div>

        <div className="service-card">
          <h3>🚓 Public Safety & Security</h3>
          <p>Police & Fire Emergency Services</p>
          <button onClick={() => openModal("Public Safety & Security")}>
            Report Safety Concern
          </button>
        </div>

      </div>

      {/* REPORT MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Report Issue - {selectedService}</h2>

            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Your Name" required />
              <input type="tel" placeholder="Mobile Number" required />
              <input type="text" placeholder="Location / Area" required />
              <textarea
                placeholder="Describe the issue..."
                rows="4"
                required
              ></textarea>

              <div className="modal-buttons">
                <button type="submit" className="submit-btn">
                  Submit
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  );
}

export default Services;