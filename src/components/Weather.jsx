import React, { useEffect, useState } from "react";
import "./Weather.css";
import search_icon from "../assets/search.png";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";
import humidity_icon from "../assets/humidity.png";

function Weather() {

    const [weatherData, setWeatherData] = useState(false);
    const allIcons = {
        "01d" : clear_icon,
        "01n" : clear_icon,
        "02d" : cloud_icon,
        "02n" : cloud_icon,
    }

    async function Search(city){
        try{
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`

            console.debug("Fetching weather for:", city);
            const response = await fetch(url);
            console.debug("Response status:", response.status);
            const data = await response.json();
            console.log(data);
            setWeatherData({
                humidity : data.main.humidity,
                windSpeed: data.wind.speed,
                temperature: Math.floor(data.main.temp),
                location: data.name,
                icon: allIcons[data.weather[0].icon] || clear_icon,
            })
        }
        catch(error) {
            console.error("Error fetching weather data:", error)
        }
    }
    useEffect(()=>{
        Search("london");
    },[])
  return (
    <div>
      <div className="weather">
        <div className="search-bar">
          <input type="text" placeholder="Search" />
          <img src={search_icon} alt="search-icon" />
        </div>
        <img src={clear_icon} alt="" className="weather-icon" />
        <p className="temperature">16c</p>
        <p className="location">London</p>
        <div className="weather-data">
          <div className="col">
            <img src={humidity_icon} alt="" />
            <div>
              <p>91%</p>
              <span>humidity</span>
            </div>
          </div>
          <div className="col">
            <img src={wind_icon} alt="" />
            <div>
              <p>3.6 km/hr</p>
              <span>Wind Speed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Weather;