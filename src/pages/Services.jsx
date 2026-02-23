import React from "react";
import "./Services.css";

function Services() {
  return (
    <div className="services">
      <h1>Smart City Services</h1>
      <p className="subtitle">
        Access real-time city services and digital infrastructure updates.
      </p>

      <div className="services-grid">

        <div className="service-card">
          <h3>🚦 Traffic Monitoring</h3>
          <p>Live traffic density, congestion alerts and smart signal updates.</p>
          <button>View Status</button>
        </div>

        <div className="service-card">
          <h3>💧 Water Supply</h3>
          <p>Track water availability, maintenance schedules and usage reports.</p>
          <button>Check Availability</button>
        </div>

        <div className="service-card">
          <h3>💡 Electricity</h3>
          <p>Power outage alerts, consumption tracking and grid updates.</p>
          <button>View Updates</button>
        </div>

        <div className="service-card">
          <h3>🚌 Public Transport</h3>
          <p>Bus routes, metro timings and smart mobility integration.</p>
          <button>Explore Routes</button>
        </div>

        <div className="service-card">
          <h3>🌿 Environmental Monitoring</h3>
          <p>Air quality index, pollution levels and green energy tracking.</p>
          <button>View Data</button>
        </div>

        <div className="service-card">
          <h3>🚨 Emergency Services</h3>
          <p>Emergency helplines, police, fire and ambulance contacts.</p>
          <button>Contact Now</button>
        </div>

      </div>
    </div>
  );
}

export default Services;