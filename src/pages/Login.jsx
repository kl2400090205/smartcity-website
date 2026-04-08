import React, { useState, useEffect } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";

function Login({ login }) {
  const navigate = useNavigate();

  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");

  // 🔹 CAPTCHA GENERATOR
  const generateCaptcha = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(result);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  // 🔥 UPDATED LOGIN FUNCTION (CONNECTED TO BACKEND)
  const handleLogin = async () => {

    // CAPTCHA CHECK
    if (userCaptcha !== captcha) {
      alert("Invalid CAPTCHA ❌");
      generateCaptcha();
      return;
    }

    // ================= ADMIN LOGIN =================
    if (role === "admin") {
      if (email === "admin" && password === "123") {
        alert("Admin Login Successful ✅");

        login("admin");
        navigate("/admin");
      } else {
        alert("Invalid Admin Credentials ❌");
      }
    }

    // ================= USER LOGIN (BACKEND) =================
    else {
      try {
        const response = await fetch("http://localhost:5000/api/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (response.ok) {
          alert(data.message);

          // SAVE USER DATA
          localStorage.setItem("user", JSON.stringify(data.user));

          login("user");

          // REDIRECT
          navigate("/home"); // or "/dashboard"
        } else {
          alert(data.message);
        }

      } catch (error) {
        console.log(error);
        alert("Server not responding ❌");
      }
    }
  };

  return (
    <div className="login-page">

      <h1 className="portal-heading">
        Welcome to Smart City Portal
      </h1>

      <div className="login-container">
        <h2>Login</h2>

        <label>Login As</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="role-select"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <label>Email</label>
        <input
          type="text"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* CAPTCHA */}
        <div className="captcha-box">
          <span className="captcha-text">{captcha}</span>
          <button
            type="button"
            className="refresh-btn"
            onClick={generateCaptcha}
          >
            ↻
          </button>
        </div>

        <input
          type="text"
          placeholder="Enter verification code"
          value={userCaptcha}
          onChange={(e) => setUserCaptcha(e.target.value)}
        />

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="register-text">
          New user? <Link to="/register">Register</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;