import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar({ logout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();           // update login state in App.jsx
    navigate("/");      // go to login page
  };

  return (
    <div className="navbar">
      <div className="logo">🌆 SmartCity</div>

      <div className="nav-links">
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/cities">Cities</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/reports">Reports</NavLink>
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