import React, { useState } from "react";
import "./ManageCities.css";

const ManageCities = () => {
  const [cities, setCities] = useState([
    {
      name: "Vijayawada",
      image: "https://upload.wikimedia.org/wikipedia/commons/5/5b/Kanaka_Durga_Temple.jpg"
    },
    {
      name: "Tirupati",
      image: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Tirumala_Temple.jpg"
    },
    {
      name: "Visakhapatnam",
      image: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Visakhapatnam_Beach.jpg"
    }
  ]);

  const deleteCity = (cityName) => {
    const updatedCities = cities.filter(city => city.name !== cityName);
    setCities(updatedCities);
  };

  const addCity = () => {
    const newCity = prompt("Enter new city name:");
    if (newCity) {
      setCities([...cities, {
        name: newCity,
        image: "https://via.placeholder.com/400x250"
      }]);
    }
  };

  const editCity = (oldName) => {
    const newName = prompt("Enter new name:", oldName);
    if (newName) {
      const updatedCities = cities.map(city =>
        city.name === oldName ? { ...city, name: newName } : city
      );
      setCities(updatedCities);
    }
  };

  return (
    <div className="manage-container">
      <h2>Manage Cities</h2>

      <button className="add-btn" onClick={addCity}>
        ➕ Add City
      </button>

      <div className="city-grid">
        {cities.map((city, index) => (
          <div className="city-card" key={index}>
            <img src={city.image} alt={city.name} />
            <h3>{city.name}</h3>

            <div className="admin-actions">
              <button className="edit-btn" onClick={() => editCity(city.name)}>
                Edit
              </button>
              <button className="delete-btn" onClick={() => deleteCity(city.name)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageCities;