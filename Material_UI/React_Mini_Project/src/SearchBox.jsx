import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from "react";
 
export default function SearchBox({ updateWeatherInfo }){
    let[city, setCity] = useState("");

    let API_URL = "http://api.weatherstack.com/current";
    let API = "21f7ba0f498a5f119dae666315a19ff1";

    let getWeatherInfo = async() =>{
        let response = await fetch(`${API_URL}?access_key=${API}&query=${city}`);
        let JSONresponse = await response.json();
        console.log(JSONresponse);
        let result = {
            Icon: JSONresponse.current.weather_icons[0],
            Location: {
                country: JSONresponse.location.country,
                city: JSONresponse.location.name,
                region: JSONresponse.location.region,
                time_zone_id: JSONresponse.location.timezone_id
            },
            Temperature: JSONresponse.current.temperature,
            Airquality : {
                co: JSONresponse.current.air_quality.co,
                no2: JSONresponse.current.air_quality.no2,
                o3: JSONresponse.current.air_quality.o3,
                so2: JSONresponse.current.air_quality.o3
            }, 
            Astro : {
                sunrise: JSONresponse.current.astro.sunrise,
                sunset: JSONresponse.current.astro.sunset,
            },
            Humidity: JSONresponse.current.humidity,
            Weather: JSONresponse.current.weather_descriptions[0],
            IsDay: JSONresponse.current.is_day,
            Pressure: JSONresponse.current.pressure,
            UV_Index: JSONresponse.current.uv_index,
            Visibility: JSONresponse.current.visibility,
            Wind:{
                wind_dir : JSONresponse.current.wind_dir,
                wind_speed: JSONresponse.current.wind_speed,
            }
        }
        console.log(result);
        return result;
    }

    let handleChange = (event) => {
        setCity(event.target.value);
    };
    
    let handleSubmit = async(event) =>{
        event.preventDefault();
        console.log(city);
        setCity("");
        let newinfo = await getWeatherInfo();
        updateWeatherInfo(newinfo);
    };
    return(
        <div className='searchBox'>
            <h2>Search for the weather</h2>
            <form action="" onSubmit={handleSubmit}>
                <TextField 
                    id="city" 
                    label="City Name" 
                    color="grey" 
                    required 
                    value={city} 
                    onChange={handleChange}/>
                <Button 
                    type="submit"
                    style={{backgroundColor: "#000000ff",height:"55px", marginLeft:"10px"}} 
                    variant="contained">
                    search
                    </Button>
            </form>
        </div>
    );
}