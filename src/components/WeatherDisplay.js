import React from 'react';
import '../components/styles/App.css';
import { WiThermometer, WiHumidity, WiStrongWind, WiSunrise, WiSunset } from 'weather-icons-react';

const WeatherDisplay = ({ data }) => {
  const {
    name,
    sys: { country },
    main: { temp, feels_like, humidity, pressure },
    weather,
    wind: { speed },
    visibility,
    dt,
    sys: { sunrise, sunset }
  } = data;

  const weatherMain = weather[0].main;
  const description = weather[0].description;
  const icon = weather[0].icon;

  // Convert sunrise/sunset timestamps to time
  const sunriseTime = new Date(sunrise * 1000).toLocaleTimeString();
  const sunsetTime = new Date(sunset * 1000).toLocaleTimeString();

  // Weather icons mapping
  const weatherIcons = {
    'Clear': '☀️',
    'Clouds': '☁️',
    'Rain': '🌧️',
    'Snow': '❄️',
    'Thunderstorm': '⛈️',
    'Drizzle': '🌦️',
    'Mist': '🌫️',
    'Smoke': '💨',
    'Haze': '😶‍🌫️',
    'Fog': '🌁'
  };

  return (
    <div className="weather-display">
      <div className="weather-header">
        <h2>{name}, {country}</h2>
        <div className="current-weather">
          <div className="temperature">
            <span className="temp-value">{Math.round(temp)}°C</span>
            <span className="feels-like">Feels like {Math.round(feels_like)}°C</span>
          </div>
          <div className="weather-condition">
            <span className="weather-icon">{weatherIcons[weatherMain] || '🌈'}</span>
            <span className="weather-desc">{description}</span>
          </div>
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-card">
          <div className="detail-icon">
            <WiHumidity size={30} color="#4A90E2" />
          </div>
          <div className="detail-content">
            <h3>Humidity</h3>
            <p>{humidity}%</p>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon">
            <WiStrongWind size={30} color="#4A90E2" />
          </div>
          <div className="detail-content">
            <h3>Wind Speed</h3>
            <p>{speed} m/s</p>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon">
            <WiThermometer size={30} color="#4A90E2" />
          </div>
          <div className="detail-content">
            <h3>Pressure</h3>
            <p>{pressure} hPa</p>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon">
            <WiSunrise size={30} color="#4A90E2" />
          </div>
          <div className="detail-content">
            <h3>Sunrise</h3>
            <p>{sunriseTime}</p>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon">
            <WiSunset size={30} color="#4A90E2" />
          </div>
          <div className="detail-content">
            <h3>Sunset</h3>
            <p>{sunsetTime}</p>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon">👁️</div>
          <div className="detail-content">
            <h3>Visibility</h3>
            <p>{(visibility / 1000).toFixed(1)} km</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherDisplay;