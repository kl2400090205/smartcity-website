import React, { useState, useEffect } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";

function Login({ login }) {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");

  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Generate CAPTCHA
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

  // LOGIN
  const handleLogin = () => {

    if (userCaptcha !== captcha) {
      alert("Invalid CAPTCHA ❌");
      generateCaptcha();
      return;
    }

    if (email === "admin" && password === "123") {
      alert("Admin Login Successful ✅");
      login();
      navigate("/home");
    } 
    else {
      const savedEmail = localStorage.getItem("userEmail");
      const savedPassword = localStorage.getItem("userPassword");

      if (email === savedEmail && password === savedPassword) {
        alert("User Login Successful ✅");
        login();
        navigate("/home");
      } 
      else {
        alert("Invalid Email or Password ❌");
      }
    }
  };

  // RESET PASSWORD
  const handleResetPassword = () => {
    const savedEmail = localStorage.getItem("userEmail");

    if (resetEmail === savedEmail) {
      localStorage.setItem("userPassword", newPassword);
      alert("Password Updated Successfully ✅");
      setShowForgot(false);
    } else {
      alert("Email not found ❌");
    }
  };

  return (
    <div className="login-page">

      <h1 className="portal-heading">
        Welcome to Smart City Portal
      </h1>

      <div className="login-container">

        {!showForgot ? (
          <>
            <h2>Login</h2>

            <label>Email</label>
            <input
              type="text"
              placeholder="Enter username"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />

            {/* CAPTCHA */}
            <div className="captcha-box">
              <span className="captcha-text">
                {captcha.split("").map((char, index) => (
                  <span
                    key={index}
                    style={{
                      color: `hsl(${Math.random()*360}, 100%, 50%)`,
                      display: "inline-block",
                      transform: `rotate(${Math.random()*30 - 15}deg)`
                    }}
                  >
                    {char}
                  </span>
                ))}
              </span>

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
              onChange={(e)=>setUserCaptcha(e.target.value)}
            />

            <button className="login-btn" onClick={handleLogin}>
              Login
            </button>

            <p className="forgot-text" onClick={()=>setShowForgot(true)}>
              Forgot Password?
            </p>

            <p className="register-text">
              New user? <Link to="/register">Register</Link>
            </p>
          </>
        ) : (
          <>
            <h2>Reset Password</h2>

            <label>Registered Email</label>
            <input
              type="text"
              placeholder="Enter registered email"
              value={resetEmail}
              onChange={(e)=>setResetEmail(e.target.value)}
            />

            <label>New Password</label>
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e)=>setNewPassword(e.target.value)}
            />

            <button className="login-btn" onClick={handleResetPassword}>
              Update Password
            </button>

            <p className="forgot-text" onClick={()=>setShowForgot(false)}>
              Back to Login
            </p>
          </>
        )}

      </div>
    </div>
  );
}

export default Login;