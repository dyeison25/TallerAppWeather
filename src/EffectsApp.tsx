import { useState } from "react";
import { WheaterApp } from "./Components/WheaterApp";
import CitySelector from "./Components/Cities";

interface City {
  lat: number;
  lon: number;
  name: string;
}

export const EffectsApp = () => {
  const [city, setCity] = useState<City | null>(null);

  return (
    <div className="container">
      <h1> Weather App Colombia</h1>
      <CitySelector
        onCityChange={(lat, lon, name) => setCity({ lat, lon, name })}
      />
      {city && <WheaterApp lat={city.lat} lon={city.lon} name={city.name} />}
    </div>
  );
};
