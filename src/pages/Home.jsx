import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import smartImage from "../assets/images/city22.jpg";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="home-content">

        {/* LEFT SIDE */}
        <div className="left">
          <h1>
            Smart City <br />
            Management <br />
            <span>Digital Platform</span>
          </h1>

          <p>
            Monitor, manage and explore smart infrastructure, digital
            services and intelligent city solutions in one unified
            platform.
          </p>

          <div className="buttons">
            <button
              className="explore"
              onClick={() => navigate("/cities")}
            >
              Explore City
            </button>

            <button
              className="learn"
              onClick={() => navigate("/about")}
            >
              Learn More
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right">
          <div className="image-card">
            <img src={smartImage} alt="Smart City" />
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;