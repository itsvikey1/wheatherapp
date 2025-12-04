import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherDisplay from './components/WeatherDisplay';
import '../src/App.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

 const API_KEY = '984c80fb7e55c04efb3469f3473b0b1f';
  const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

  const fetchWeather = async (city) => {
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (data.cod === 200) {
        setWeatherData(data);
      } else {
        setError('City not found. Please try again.');
        setWeatherData(null);
      }
    } catch (err) {
      setError('Failed to fetch weather data. Check your connection.');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1 className="title">🌤️ Weather App</h1>
        <p className="subtitle">Get real-time weather for any city</p>
        
        <SearchBar onSearch={fetchWeather} loading={loading} />
        
        {error && <div className="error-message">{error}</div>}
        
        {weatherData && <WeatherDisplay data={weatherData} />}
        
        <div className="footer">
          <p>Powered by OpenWeatherMap API</p>
        </div>
      </div>
    </div>
  );
}

export default App;