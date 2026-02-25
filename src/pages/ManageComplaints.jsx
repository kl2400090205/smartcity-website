import React, { useState } from "react";
import "./ManageComplaints.css";

const ManageComplaints = () => {
  const [complaints, setComplaints] = useState([
    {
      id: 1,
      city: "Vijayawada",
      title: "Road Damage",
      description: "Main road near Benz Circle is damaged.",
      status: "Pending"
    },
    {
      id: 2,
      city: "Tirupati",
      title: "Water Leakage",
      description: "Water pipeline leakage near temple area.",
      status: "Pending"
    },
    {
      id: 3,
      city: "Visakhapatnam",
      title: "Garbage Issue",
      description: "Garbage not collected for 3 days.",
      status: "Pending"
    }
  ]);

  const updateStatus = (id, newStatus) => {
    const updated = complaints.map((comp) =>
      comp.id === id ? { ...comp, status: newStatus } : comp
    );
    setComplaints(updated);
  };

  const deleteComplaint = (id) => {
    const updated = complaints.filter((comp) => comp.id !== id);
    setComplaints(updated);
  };

  return (
    <div className="complaints-container">
      <h2>Manage Complaints</h2>

      <div className="complaint-grid">
        {complaints.map((comp) => (
          <div className="complaint-card" key={comp.id}>
            <h3>{comp.title}</h3>
            <p><strong>City:</strong> {comp.city}</p>
            <p>{comp.description}</p>
            <p className={`status ${comp.status.toLowerCase()}`}>
              Status: {comp.status}
            </p>

            <div className="admin-actions">
              <button
                className="approve-btn"
                onClick={() => updateStatus(comp.id, "Approved")}
              >
                Approve
              </button>

              <button
                className="reject-btn"
                onClick={() => updateStatus(comp.id, "Rejected")}
              >
                Reject
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteComplaint(comp.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageComplaints;