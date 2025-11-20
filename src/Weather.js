import React, { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "YOUR_API_KEY";

  const fetchWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    try {
      const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

      const res = await fetch(URL);
      if (!res.ok) {
        throw new Error("City not found");
      }

      const json = await res.json();
      setData(json);
      setError("");
    } catch (err) {
      setError(err.message);
      setData(null);
    }
  };

  return (
    <div style={styles.box}>
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={styles.input}
      />
      <button onClick={fetchWeather} style={styles.button}>
        Search
      </button>

      {error && <p style={styles.error}>{error}</p>}

      {data && (
        <div style={styles.result}>
          <h2>{data.name}</h2>
          <img
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
            alt="icon"
          />

          <h3>{data.weather[0].description}</h3>
          <p>🌡 Temp: {data.main.temp}°C</p>
          <p>💧 Humidity: {data.main.humidity}%</p>
          <p>💨 Wind: {data.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  box: {
    width: "350px",
    margin: "auto",
    padding: "20px",
    background: "#f4f4f4",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },
  input: {
    width: "80%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #aaa",
  },
  button: {
    marginTop: "10px",
    padding: "10px 15px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  error: {
    color: "red",
    marginTop: "10px",
  },
  result: {
    marginTop: "20px",
  },
};

export default Weather;
