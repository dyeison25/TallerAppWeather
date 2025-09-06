interface Props {
  onCityChange: (lat: number, lon: number, name: string) => void;
}

const cities = [
  { name: "Bogotá", lat: 4.6097, lon: -74.0817 },
  { name: "Medellín", lat: 6.2442, lon: -75.5812 },
  { name: "Cali", lat: 3.4372, lon: -76.5225 },
  { name: "Barranquilla", lat: 10.9639, lon: -74.7964 },
  { name: "Cartagena", lat: 10.391, lon: -75.4794 },
  { name: "Bucaramanga", lat: 7.1254, lon: -73.1198 },
  { name: "Pereira", lat: 4.8143, lon: -75.6946 },
  { name: "Cúcuta", lat: 7.8939, lon: -72.5078 },
  { name: "Santa Marta", lat: 11.2408, lon: -74.199 },
  { name: "Manizales", lat: 5.0703, lon: -75.5138 }
];

export default function CitySelector({ onCityChange }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const city = cities.find((c) => c.name === e.target.value);
    if (city) {
      onCityChange(city.lat, city.lon, city.name);
    }
  };

  return (
    <div className="mb-3">
      <label className="form-label">Selecciona una ciudad:</label>
      <select className="form-select" onChange={handleChange} defaultValue="">
        <option value="" disabled>
          -- Escoge una ciudad --
        </option>
        {cities.map((city) => (
          <option key={city.name} value={city.name}>
            {city.name}
          </option>
        ))}
      </select>
    </div>
  );
}
