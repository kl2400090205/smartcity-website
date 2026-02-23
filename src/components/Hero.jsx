import React from "react";

import city from "../assets/images/city1.jpg";

function Hero(){

return(

<div
className="hero"
style={{
backgroundImage: `url(${city})`
}}
>

<h1>

Welcome to Smart City App

</h1>

</div>

);

}

export default Hero;
