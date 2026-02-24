import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar({ logout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="logo">🌆 SmartCity</div>

      <div className="nav-links">
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/cities">Cities</NavLink>
        <NavLink to="/services">Services</NavLink>

        {/* ✅ Correct Link */}
        <NavLink to="/complaint">Raise a Complaint</NavLink>
        <NavLink to="/my-complaints">My Complaints</NavLink>

        <NavLink to="/about">About</NavLink>
        <NavLink to="/profile">Profile</NavLink>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;