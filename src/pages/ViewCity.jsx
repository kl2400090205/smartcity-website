import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Cities.css";

import vijayawada from "../assets/images/vijayawada.jpg";
import tirupati from "../assets/images/tirupathi.jpg";
import vizag from "../assets/images/visakapatanam.jpg";
import guntur from "../assets/images/anathapur.jpg";

function ViewCity() {
  const [searchTerm, setSearchTerm] = useState("");

  const cities = [
    { name: "Vijayawada", image: vijayawada },
    { name: "Tirupati", image: tirupati },
    { name: "Visakhapatnam", image: vizag },
    { name: "Guntur", image: guntur },
  ];

  // Filter cities based on search
  const filteredCities = cities.filter((city) =>
    city.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="cities-container">
      <h2>Cities in Andhra Pradesh</h2>

      {/* 🔍 Search Bar */}
      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search city..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="city-grid">
        {filteredCities.length > 0 ? (
          filteredCities.map((city, index) => (
            <Link
              to={`/city/${city.name.toLowerCase()}`}
              key={index}
              className="city-link"
            >
              <div className="city-card">
                <img src={city.image} alt={city.name} />
                <h3>{city.name}</h3>
              </div>
            </Link>
          ))
        ) : (
          <p className="no-result">No cities found 😔</p>
        )}
      </div>
    </div>
  );
}

export default ViewCity;