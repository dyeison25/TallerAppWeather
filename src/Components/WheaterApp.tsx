import { useEffect, useState } from "react";
import { getWeather } from "../Helpers/GetWeather";

interface Props {
  lat: number;
  lon: number;
  name: string;
}

export const WheaterApp = ({ lat, lon, name }: Props) => {
  const [weather, setWeather] = useState<{
    temperature: number;
    windspeed: number;
    weathercode: number;
  } | null>(null);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    setLoading(true);
    setError("");
    getWeather(lat, lon)
      .then((data) => {
        setWeather(data);
        setLoading(false);
      })
      .catch(() => {
        setError(" No se pudo obtener el clima");
        setLoading(false);
      });
  }, [lat, lon]);

  return (
    <div className="card shadow p-3 mt-3 weather-card">
      <h2 className="card-title text-center">Clima en {name}</h2>
      {loading && <p className="text-primary text-center">Cargando...</p>}
      {error && <p className="text-danger text-center">{error}</p>}
      {weather && (
        <div className="card-body text-center">
          <p> <strong>Temperatura:</strong> {weather.temperature} °C</p>
          <p> <strong>Viento:</strong> {weather.windspeed} km/h</p>
          <p> <strong>Código:</strong> {weather.weathercode}</p>
        </div>
      )}
    </div>
  );
};
