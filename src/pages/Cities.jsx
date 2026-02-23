import React from "react";
import { useNavigate } from "react-router-dom";
import "./Cities.css";

function Cities() {
  const navigate = useNavigate();

  return (
    <div className="cities-container">

      <div
        className="city-card"
        onClick={() => navigate("/city/vijayawada")}
      >
        <img src="/images/vijayawada.jpg" alt="Vijayawada" />
        <h3>Vijayawada</h3>
      </div>

      <div
        className="city-card"
        onClick={() => navigate("/city/tirupati")}
      >
        <img src="/images/tirupati.jpg" alt="Tirupati" />
        <h3>Tirupati</h3>
      </div>

      <div
        className="city-card"
        onClick={() => navigate("/city/visakhapatnam")}
      >
        <img src="/images/visakhapatnam.jpg" alt="Visakhapatnam" />
        <h3>Visakhapatnam</h3>
      </div>

    </div>
  );
}

export default Cities;