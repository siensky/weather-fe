import { useState } from "react";
import "./App.css";
import useFetch from "./useFetchApi";
import type { WeatherData } from "./types/types";

function App() {
  const [ selectedCity, setSelectedCity ] = useState<string | null>(null);
  const [ search, setSearch ] = useState("");
  const [ isCelsius, setIsCelsius] = useState(false);

  const {data, loading, error} = useFetch<WeatherData>(
    selectedCity ? `/weather?city=${selectedCity}` : ""
  )

  const cities = ["Stockholm", "Göteborg", "Malmö", "Kiruna", "Uppsala"];

  const filteredCities = cities.filter((city) =>
    city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
     <input
        type="search"
        onChange={(e) => setSearch(e.target.value)}
        value={search}
        placeholder="City"
      />


      {search !== "" && (
        <div>
        

          <ul>
            {filteredCities.map((city) => (
              <li key={city} onClick={() => setSelectedCity(city)} >
                {city}
              </li>
            ))}
          </ul>
          {loading && <p>Loading weather...</p>}
          {error && <p>Error: {error}</p> }

          {data && !loading && (
            <div className="weather-display">
                <button onClick={() => setIsCelsius(!isCelsius)}>
            Show in {isCelsius ? "Fahrenheit" : "Celsius"}
          </button>
              <h2>{data.name}</h2>
              <h4>2026-03-26</h4>
              <h1>{isCelsius ? `${data.temp}°C` : `${(data.temp * 1.8 + 32).toFixed(1)}°F`}</h1>
              <span>{data.icon}</span>

              <div className="weather-grid">
                <div>UV index: 2</div>
                <div>Wind: 4 m/s</div>
                <div>Sensation: {isCelsius ? "10°C" : "50°F"}</div>
                <div>Nederbörd: 0mm</div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default App;
