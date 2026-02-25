import React from "react";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const stats = [
    { title: "Total Cities", value: 10, icon: "🏙" },
    { title: "Total Complaints", value: 45, icon: "📢" },
    { title: "Approved", value: 20, icon: "✅" },
    { title: "Pending", value: 15, icon: "⏳" },
    { title: "Rejected", value: 10, icon: "❌" },
  ];

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-header">
        <h1>Welcome Admin 👑</h1>
        <p>System Overview & Analytics</p>
      </div>

      <div className="dashboard-cards">
        {stats.map((item, index) => (
          <div className="dashboard-card" key={index}>
            <div className="icon">{item.icon}</div>
            <h2>{item.value}</h2>
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;