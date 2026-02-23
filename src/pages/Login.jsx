import React, { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";

function Login({ login }) {

const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");


// LOGIN FUNCTION
const handleLogin = () => {

// default admin login
if(email === "admin" && password === "123"){

alert("Admin Login Successful");

login();

navigate("/home");

}

// registered user login
else{

const savedEmail = localStorage.getItem("userEmail");
const savedPassword = localStorage.getItem("userPassword");

if(email === savedEmail && password === savedPassword){

alert("User Login Successful");

login();

navigate("/home");

}
else{

alert("Invalid Email or Password");

}

}

};


return(

<div className="login-page">

{/* HEADING */}
<h1 className="portal-heading">
Welcome to Smart City Portal
</h1>


{/* LOGIN BOX */}
<div className="login-container">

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