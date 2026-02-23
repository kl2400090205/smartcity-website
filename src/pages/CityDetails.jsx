import React from "react";
import { useParams } from "react-router-dom";
import "./CityDetails.css";

function CityDetails() {
  const { cityName } = useParams();

  let cityData;

  // ================== VIJAYAWADA ==================
  if (cityName === "vijayawada") {
    cityData = {
      name: "Vijayawada",
      overview: "Vijayawada is one of the fastest-growing cities in Andhra Pradesh. It is known for its business activity, transport connectivity, and cultural importance. The city plays a major role in trade and development.",
      population: "1.7 Million",
      area: "61.88 km²",
      highlights: [
        "Kanaka Durga Temple",
        "Prakasam Barrage",
        "Major Railway Junction",
        "Commercial & Educational Hub"
      ],
      weather: "32°C – Sunny",
      traffic: "Moderate",
      aqi: "78 – Moderate",
      power: "Normal (No outages)",
      water: "6AM–9AM & 5PM–8PM",
      buses: "5:30 AM – 10:30 PM (15–20 min frequency)",
      trains: "24 Hours – Major Express Available",
      peakTraffic: "8 AM – 10 AM & 5 PM – 8 PM",
      heavyAreas: "Benz Circle, MG Road",
      hospitals: [
        "Government General Hospital – +91 866 2571234",
        "Ramesh Hospitals – +91 866 2485555"
      ]
    };
  }

  // ================== HYDERABAD ==================
  else if (cityName === "hyderabad") {
    cityData = {
      name: "Hyderabad",
      overview: "Hyderabad is the capital of Telangana and a leading IT hub of India. It is famous for its historical monuments, IT parks, and world-renowned cuisine.",
      population: "10.5 Million",
      area: "650 km²",
      highlights: [
        "Charminar",
        "HITEC City",
        "Golconda Fort",
        "Ramoji Film City"
      ],
      weather: "30°C – Partly Cloudy",
      traffic: "Heavy",
      aqi: "95 – Moderate",
      power: "Stable",
      water: "5AM–8AM & 6PM–9PM",
      buses: "5:00 AM – 11:00 PM (10–15 min frequency)",
      trains: "MMTS & Metro Available",
      peakTraffic: "9 AM – 11 AM & 6 PM – 9 PM",
      heavyAreas: "Madhapur, Gachibowli, Ameerpet",
      hospitals: [
        "Apollo Hospitals – +91 40 23607777",
        "Yashoda Hospitals – +91 40 45674567"
      ]
    };
  }

  // ================== VISAKHAPATNAM ==================
  else if (cityName === "visakhapatnam") {
    cityData = {
      name: "Visakhapatnam",
      overview: "Visakhapatnam (Vizag) is a beautiful coastal city known for its beaches, port activities, and industrial growth. It is one of the major ports of India.",
      population: "2.1 Million",
      area: "681 km²",
      highlights: [
        "RK Beach",
        "Kailasagiri Hill Park",
        "Submarine Museum",
        "Major Seaport"
      ],
      weather: "29°C – Humid",
      traffic: "Light to Moderate",
      aqi: "65 – Good",
      power: "Normal",
      water: "6AM–10AM & 5PM–8PM",
      buses: "5:30 AM – 10:00 PM",
      trains: "24 Hours – East Coast Railway",
      peakTraffic: "8 AM – 9:30 AM & 5 PM – 7 PM",
      heavyAreas: "Dwaraka Nagar, MVP Colony",
      hospitals: [
        "KIMS Hospital – +91 891 3044444",
        "Apollo Hospital Vizag – +91 891 2529611"
      ]
    };
  }

  else {
    return <h2 style={{ textAlign: "center" }}>City Not Found</h2>;
  }

  return (
    <div className="city-details-page">
      <h1>🏙 {cityData.name} – CITY DETAILS</h1>

      {/* 1️⃣ Overview */}
      <section>
        <h2>🏙 1️⃣ City Overview</h2>
        <p>{cityData.overview}</p>
        <p><strong>Population:</strong> {cityData.population}</p>
        <p><strong>Area:</strong> {cityData.area}</p>
        <ul>
          {cityData.highlights.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      {/* 2️⃣ Live Status */}
      <section>
        <h2>🚦 2️⃣ Live City Status</h2>
        <p>🌡 Weather: {cityData.weather}</p>
        <p>🚗 Traffic Status: {cityData.traffic}</p>
        <p>🌫 AQI: {cityData.aqi}</p>
        <p>💡 Power: {cityData.power}</p>
        <p>💧 Water Supply: {cityData.water}</p>
      </section>

      {/* 3️⃣ Transport */}
      <section>
        <h2>🚌 3️⃣ Transport Information</h2>
        <p>🚌 Buses: {cityData.buses}</p>
        <p>🚆 Trains/Metro: {cityData.trains}</p>
        <p>🛣 Peak Traffic: {cityData.peakTraffic}</p>
        <p>📍 Heavy Areas: {cityData.heavyAreas}</p>
      </section>

      {/* 4️⃣ Services */}
      <section>
        <h2>🏛 4️⃣ City Services</h2>
        <ul>
          <li>✔ Pay Electricity Bill</li>
          <li>✔ Pay Water Bill</li>
          <li>✔ Property Tax Payment</li>
          <li>✔ Report Pothole</li>
          <li>✔ Report Garbage Issue</li>
          <li>✔ Apply for Birth / Income Certificate</li>
          <li>✔ Track Complaint Status</li>
        </ul>
      </section>

      {/* 5️⃣ Emergency */}
      <section>
        <h2>🚨 5️⃣ Emergency Contacts</h2>
        <p>🚓 Police: 100</p>
        <p>🚑 Ambulance: 108</p>
        <p>🔥 Fire: 101</p>
        <h4>🏥 Nearest Hospitals:</h4>
        <ul>
          {cityData.hospitals.map((hospital, index) => (
            <li key={index}>{hospital}</li>
          ))}
        </ul>
      </section>

      {/* 6️⃣ Attractions */}
      <section>
        <h2>🌿 6️⃣ City Highlights & Attractions</h2>
        <ul>
          {cityData.highlights.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

    </div>
  );
}

export default CityDetails;