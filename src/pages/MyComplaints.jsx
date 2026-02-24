import React, { useState, useEffect } from "react";
import "./MyComplaints.css";

function MyComplaints() {

  const [filter, setFilter] = useState("All");
  const [complaints, setComplaints] = useState([]);

  // Load complaints from localStorage
  useEffect(() => {
    const storedComplaints =
      JSON.parse(localStorage.getItem("complaints")) || [];
    setComplaints(storedComplaints);
  }, []);

  // Filter Logic
  const filteredComplaints =
    filter === "All"
      ? complaints
      : complaints.filter((c) => c.status === filter);

  return (
    <div className="my-complaints-page">
      <h1>My Complaints</h1>

      {/* Filter Section */}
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
              <th>Issue</th>
              <th>Location</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredComplaints.map((complaint) => (
              <tr key={complaint.id}>
                <td>SC{complaint.id}</td>
                <td>{complaint.issue}</td>
                <td>{complaint.location}</td>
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