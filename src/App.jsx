import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ViewCity from "./pages/ViewCity";
import AddCity from "./pages/AddCity";
import Profile from "./pages/Profile";
import CityDetails from "./pages/CityDetails";
import About from "./pages/About";
import Services from "./pages/Services";
import Complaint from "./pages/Complaint";
import MyComplaints from "./pages/MyComplaints";

import "./App.css";

/* 🔐 Protected Route */
function ProtectedRoute({ isLoggedIn, children }) {
  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <Router>

      {/* Show Navbar only when logged in */}
      {isLoggedIn && <Navbar logout={handleLogout} />}

      <Routes>

        {/* Login */}
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <Navigate to="/home" replace />
            ) : (
              <Login login={handleLogin} />
            )
          }
        />

        {/* Register */}
        <Route path="/register" element={<Register />} />

        {/* Home */}
        <Route
          path="/home"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Home />
            </ProtectedRoute>
          }
        />

        {/* Services */}
        <Route
          path="/services"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Services />
            </ProtectedRoute>
          }
        />

        {/* Raise Complaint */}
        <Route
          path="/complaint"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Complaint />
            </ProtectedRoute>
          }
        />

        {/* My Complaints */}
        <Route
          path="/my-complaints"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <MyComplaints />
            </ProtectedRoute>
          }
        />

        {/* Cities */}
        <Route
          path="/cities"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <ViewCity />
            </ProtectedRoute>
          }
        />

        {/* City Details */}
        <Route
          path="/city/:cityName"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <CityDetails />
            </ProtectedRoute>
          }
        />

        {/* Add City */}
        <Route
          path="/add-city"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <AddCity />
            </ProtectedRoute>
          }
        />

        {/* About */}
        <Route
          path="/about"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <About />
            </ProtectedRoute>
          }
        />

        {/* Profile */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Catch All */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  );
}

export default App;