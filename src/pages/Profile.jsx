import React, { useEffect, useState } from "react";
import "./Profile.css";
import { useNavigate } from "react-router-dom";

function Profile({ logout }) {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("view");
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  useEffect(() => {
    setUser({
      name: localStorage.getItem("userName") || "VENKATESH",
      email: localStorage.getItem("userEmail") || "gmail@gmail.com",
      phone: localStorage.getItem("userPhone") || "+91 9876543210",
      address: localStorage.getItem("userAddress") || "Smart City, India"
    });
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    localStorage.setItem("userName", user.name);
    localStorage.setItem("userEmail", user.email);
    localStorage.setItem("userPhone", user.phone);
    localStorage.setItem("userAddress", user.address);
    alert("Profile Updated Successfully!");
    setActiveTab("view");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="profile-page">

      <div className="profile-card">

        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="profile"
          className="profile-img"
        />

        <h2>{user.name}</h2>

        {/* Dropdown Menu */}
        <div className="profile-menu">
          <button onClick={() => setActiveTab("view")}>View Profile</button>
          <button onClick={() => setActiveTab("edit")}>Edit Profile</button>
          <button onClick={() => setActiveTab("password")}>Change Password</button>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>

        {/* View Profile */}
        {activeTab === "view" && (
          <div className="info">
            <p>📧 <strong>Email:</strong> {user.email}</p>
            <p>📱 <strong>Phone:</strong> {user.phone}</p>
            <p>🏠 <strong>Address:</strong> {user.address}</p>
          </div>
        )}

        {/* Edit Profile */}
        {activeTab === "edit" && (
          <div className="edit-form">
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
              placeholder="Name"
            />
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              placeholder="Email"
            />
            <input
              type="text"
              name="phone"
              value={user.phone}
              onChange={handleChange}
              placeholder="Phone"
            />
            <input
              type="text"
              name="address"
              value={user.address}
              onChange={handleChange}
              placeholder="Address"
            />
            <button onClick={handleSave}>Save Changes</button>
          </div>
        )}

        {/* Change Password */}
        {activeTab === "password" && (
          <div className="edit-form">
            <input type="password" placeholder="Current Password" />
            <input type="password" placeholder="New Password" />
            <input type="password" placeholder="Confirm New Password" />
            <button>Update Password</button>
          </div>
        )}

      </div>

    </div>
  );
}

export default Profile;