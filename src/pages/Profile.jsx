import React, { useEffect, useState } from "react";
import "./Profile.css";
import { useNavigate } from "react-router-dom";

function Profile({ logout }) {

const navigate = useNavigate();

const [user, setUser] = useState({});

useEffect(()=>{

setUser({

name: localStorage.getItem("userName") || "VENKATESH",

email: localStorage.getItem("userEmail") || "Gmail@gmail.com",

phone: localStorage.getItem("userPhone") || "+91 9876543210",

city: localStorage.getItem("userCity") || "Smart City"

});

}, []);


const handleLogout = ()=>{

logout();

navigate("/");

};


return(

<div className="profile-page">

<div className="profile-card">


<img
src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
className="profile-img"
/>


<h2>{user.name}</h2>


<div className="info">

<p>📧 {user.email}</p>

<p>📱 {user.phone}</p>

<p>🏙 {user.city}</p>

</div>





</div>

</div>

);

}

export default Profile;