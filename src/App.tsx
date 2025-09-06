import React, { useState } from "react";
import './App.css';
import { WheaterApp } from "./Components/WheaterApp";
import CitySelector from "./Components/Cities";

const App: React.FC = () => {
  const [city, setCity] = useState<{ lat: number; lon: number; name: string } | null>(null);

  return (
    <div className="container text-center mt-5">
      <h1 className="mb-4">Weather App</h1>
      
      {/* Selector de ciudades */}
      <CitySelector
        onCityChange={(lat, lon, name) => setCity({ lat, lon, name })}
      />

      {/* Si ya hay ciudad seleccionada, mostramos el clima */}
      {city && <WheaterApp lat={city.lat} lon={city.lon} name={city.name} />}
    </div>
  );
};

export default App;
