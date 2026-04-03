import { useState } from "react";
import "./App.css";
import { apiEndpoints } from "./api/client";
import useFetch from "./useFetchApi";
import type { City, WeatherData } from "./types/types";

const toNumber = (value: number | undefined, fallback = 0) => value ?? fallback;



function App() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [activeCityId, setActiveCityId] = useState("");
  const [isCelsius, setIsCelsius] = useState(false);

  const {
    data: cityResults,
    loading: cityLoading,
    error: cityError,
  } = useFetch<City[]>(search ? apiEndpoints.citiesSearch(search) : "");

  const {
    data: weather,
    loading: weatherLoading,
    error: weatherError,
  } = useFetch<WeatherData>(activeCityId ? apiEndpoints.currentWeatherByCityId(activeCityId) : "");

  const filteredCities = (cityResults ?? []).filter((city) =>
    city.name.toLowerCase().includes(search.toLowerCase())
  );

  const tempC = toNumber(weather?.temperatureC ?? weather?.temp);
  const feelsLikeC = toNumber(weather?.feelsLikeC ?? weather?.sensation);
  const uvIndex = toNumber(weather?.uvIndex ?? weather?.uv);
  const windKph = toNumber(weather?.windKph ?? weather?.wind);
  const weatherIcon = weather?.weatherEmoji ?? weather?.icon ?? "N/A";
  const precipitation = weather?.precipAmountMm ?? 0;
  const weatherNotFound = weatherError.toLowerCase().includes("not found");

  const selectCity = (city: City) => {
    setSelectedCity(city);
    setActiveCityId(city.id);
    setSearch(city.name);
    setShowSuggestions(false);
  };

  const handleEnterSelect = () => {
    const exactMatch = filteredCities.find(
      (city) => city.name.toLowerCase() === search.trim().toLowerCase()
    );
    if (exactMatch) {
      selectCity(exactMatch);
    }
  };

  return (
    <main className="app-shell">
      <section className="app-card">
        <div className="search-section">
          <h1 className="app-title">Weather</h1>
          <p className="app-subtitle">Search a city and view current conditions.</p>

          <input
            className="search-input"
            type="search"
            onChange={(e) => {
              setSearch(e.target.value);
              setShowSuggestions(true);
              setSelectedCity(null);
              setActiveCityId("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleEnterSelect();
              }
            }}
            value={search}
            placeholder="City"
          />

          {showSuggestions && search !== "" && (
            <ul className="city-list">
              {filteredCities.map((city) => (
                <li className="city-item" key={city.id} onClick={() => selectCity(city)}>
                  {city.name}
                </li>
              ))}
            </ul>
          )}
          {cityLoading && <p className="status-text">Searching cities...</p>}
          {cityError && <p className="status-text error-text">Error searching cities: {cityError}</p>}
        </div>

        <div className="weather-section">
          {weatherLoading && <p className="status-text">Loading weather...</p>}
          {!weatherNotFound && weatherError && (
            <p className="status-text error-text">Error loading weather: {weatherError}</p>
          )}
          {weatherNotFound && selectedCity && (
            <p className="status-text">
              No weather data exists yet for <strong>{selectedCity.name}</strong>. Try another city.
            </p>
          )}

          {weather && !weatherLoading ? (
            <div className="weather-display">
              <button className="toggle-button" onClick={() => setIsCelsius(!isCelsius)}>
                Show in {isCelsius ? "Fahrenheit" : "Celsius"}
              </button>
              <h2 className="weather-city">{selectedCity?.name ?? weather.city ?? "Selected city"}</h2>
              <h4 className="weather-date">Current weather</h4>
              <h1 className="weather-temp">
                {isCelsius ? `${tempC}°C` : `${(tempC * 1.8 + 32).toFixed(1)}°F`}
              </h1>
              <span className="weather-icon">{weatherIcon}</span>

              <div className="weather-grid">
                <div>UV index: {uvIndex}</div>
                <div>Wind: {windKph} km/h</div>
                <div>
                  Sensation:{" "}
                  {isCelsius
                    ? `${feelsLikeC}°C`
                    : `${(feelsLikeC * 1.8 + 32).toFixed(1)}°F`}
                </div>
                <div>Nederbord: {precipitation}mm</div>
              </div>
            </div>
          ) : (
            <div className="weather-placeholder">
              <p>Select a city to see the current weather.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
