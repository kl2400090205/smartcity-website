import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import AdminNavbar from "./components/AdminNavbar";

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
import AdminDashboard from "./pages/AdminDashboard";
import ManageCities from "./pages/ManageCities";
import ManageComplaints from "./pages/ManageComplaints";

import "./App.css";

/* 🔐 Protected Route */
function ProtectedRoute({ isLoggedIn, role, allowedRole, children }) {
  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  if (allowedRole && role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState("");

  // ✅ Load login state from localStorage
  useEffect(() => {
    const storedRole = localStorage.getItem("role");

    if (storedRole) {
      setIsLoggedIn(true);
      setUserRole(storedRole);
    }
  }, []);

  // ✅ LOGIN HANDLER
  const handleLogin = (role) => {
    localStorage.setItem("role", role);
    setIsLoggedIn(true);
    setUserRole(role);
  };

  // ✅ LOGOUT HANDLER
  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("user"); // 🔥 also remove user data
    setIsLoggedIn(false);
    setUserRole("");
  };

  return (
    <Router>

      {/* 🔹 USER NAVBAR */}
      {isLoggedIn && userRole === "user" && (
        <Navbar logout={handleLogout} role={userRole} />
      )}

      {/* 🔹 ADMIN NAVBAR */}
      {isLoggedIn && userRole === "admin" && (
        <AdminNavbar logout={handleLogout} />
      )}

      <Routes>

        {/* ================= LOGIN ================= */}
        <Route
          path="/"
          element={
            isLoggedIn ? (
              userRole === "admin" ? (
                <Navigate to="/admin" replace />
              ) : (
                <Navigate to="/home" replace />
              )
            ) : (
              <Login login={handleLogin} />
            )
          }
        />

        {/* ================= REGISTER ================= */}
        <Route path="/register" element={<Register />} />

        {/* ================= ADMIN ROUTES ================= */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
              role={userRole}
              allowedRole="admin"
            >
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manage-cities"
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
              role={userRole}
              allowedRole="admin"
            >
              <ManageCities />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manage-complaints"
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
              role={userRole}
              allowedRole="admin"
            >
              <ManageComplaints />
            </ProtectedRoute>
          }
        />

        {/* ================= USER ROUTES ================= */}

        <Route
          path="/home"
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
              role={userRole}
              allowedRole="user"
            >
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/services"
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
              role={userRole}
              allowedRole="user"
            >
              <Services />
            </ProtectedRoute>
          }
        />

        <Route
          path="/complaint"
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
              role={userRole}
              allowedRole="user"
            >
              <Complaint />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-complaints"
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
              role={userRole}
              allowedRole="user"
            >
              <MyComplaints />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cities"
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
              role={userRole}
              allowedRole="user"
            >
              <ViewCity />
            </ProtectedRoute>
          }
        />

        <Route
          path="/city/:cityName"
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
              role={userRole}
              allowedRole="user"
            >
              <CityDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-city"
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
              role={userRole}
              allowedRole="user"
            >
              <AddCity />
            </ProtectedRoute>
          }
        />

        <Route
          path="/about"
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
              role={userRole}
              allowedRole="user"
            >
              <About />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
              role={userRole}
              allowedRole="user"
            >
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* ================= DEFAULT ================= */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  );
}

export default App;