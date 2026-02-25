import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./AdminNavbar.css";

function AdminNavbar({ logout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("role");
    logout();
    navigate("/");
  };

  return (
    <div className="admin-navbar">
      <div className="admin-logo">
        🌆 <span>SmartCity</span>
      </div>

      <div className="admin-links">
        <NavLink to="/admin">Dashboard</NavLink>
        <NavLink to="/manage-cities">Manage Cities</NavLink>
        <NavLink to="/manage-complaints">Manage Complaints</NavLink>

        <button className="admin-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default AdminNavbar;