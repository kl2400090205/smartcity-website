import React, { useState } from "react";
import "./Register.css";
import { useNavigate, Link } from "react-router-dom";

function Register(){

const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");


// REGISTER FUNCTION
const handleRegister = () => {

// empty check
if(email === "" || password === "" || confirmPassword === ""){

alert("Please fill all fields");

return;

}


// password match check
if(password !== confirmPassword){

alert("Passwords do not match");

return;

}


// save user
localStorage.setItem("userEmail", email);
localStorage.setItem("userPassword", password);
localStorage.setItem("userName", name);
localStorage.setItem("userEmail", email);
localStorage.setItem("userPhone", phone);
localStorage.setItem("userCity", city);

alert("Registration Successful");

navigate("/");

};


return(

<div className="login-page">

<div className="login-container">

<h2>Register</h2>


<label>Email</label>

<input
type="email"
placeholder="Enter email"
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


<label>Confirm Password</label>

<input
type="password"
placeholder="Confirm password"
value={confirmPassword}
onChange={(e)=>setConfirmPassword(e.target.value)}
/>


<button className="login-btn" onClick={handleRegister}>
Register
</button>


<p className="register-text">

Already user? <Link to="/">Login</Link>

</p>


</div>

</div>

);

}

export default Register;