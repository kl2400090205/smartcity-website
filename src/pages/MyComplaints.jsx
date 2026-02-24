import React, { useState } from "react";
import "./MyComplaints.css";

function MyComplaints() {
  const [filter, setFilter] = useState("All");

  // Dummy Complaint Data (Later you can connect backend)
  const complaints = [
    {
      id: "SC001",
      category: "Broken Street Light",
      date: "2026-02-20",
      status: "Pending"
    },
    {
      id: "SC002",
      category: "Garbage Collection",
      date: "2026-02-18",
      status: "In Progress"
    },
    {
      id: "SC003",
      category: "Road Damage",
      date: "2026-02-15",
      status: "Resolved"
    }
  ];

  const filteredComplaints =
    filter === "All"
      ? complaints
      : complaints.filter((c) => c.status === filter);

  return (
    <div className="my-complaints-page">
      <h1>My Complaints</h1>

      {/* Filter */}
      <div className="filter-section">
        <label>Filter by Status:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      {/* Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Complaint ID</th>
              <th>Category</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredComplaints.map((complaint) => (
              <tr key={complaint.id}>
                <td>{complaint.id}</td>
                <td>{complaint.category}</td>
                <td>{complaint.date}</td>
                <td>
                  <span className={`status ${complaint.status.replace(" ", "")}`}>
                    {complaint.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredComplaints.length === 0 && (
          <p className="no-data">No complaints found.</p>
        )}
      </div>
    </div>
  );
}

export default MyComplaints;