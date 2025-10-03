//import { useState } from 'react'
import Infobox from './Infobox'
import SearchBox from './SearchBox'
import { useState } from "react"

function WeatherApp() {
  const[weatherinfo, setweatherinfo] = useState({
  Icon: "https://cdn.weatherapi.com/weather/64x64/day/113.png",
  Location: {
    country: "India",
    city: "Delhi",
    region: "Delhi",
    time_zone_id: "Asia/Kolkata"
  },
  Temperature: 25,
  Airquality: {
    co: 200.5,
    no2: 15.3,
    o3: 30.1,
    so2: 5.6
  },
  Astro: {
    sunrise: "06:10 AM",
    sunset: "06:45 PM"
  },
  Humidity: 70,
  Weather: "Sunny",
  IsDay: "yes",
  Pressure: 1012,
  UV_Index: 5,
  Visibility: 10,
  Wind: {
    wind_dir: "NE",
    wind_speed: 12
  }
});

  let updateWeatherInfo = (newinfo) =>{
    console.log(newinfo);
    setweatherinfo (newinfo);
  }
  return (
    <div>
      <SearchBox updateWeatherInfo={updateWeatherInfo}/> 
      <Infobox info={weatherinfo}/>
    </div>
  )
}

export default WeatherApp
