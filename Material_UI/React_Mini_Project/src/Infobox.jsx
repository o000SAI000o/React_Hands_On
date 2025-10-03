import "./Infobox.css";
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function Infobox({ info }) {
  return (
    <div className="Infobox">
      <h1>Weather Report</h1>
      <Card sx={{ maxWidth: 800 }}>
        <CardMedia
          sx={{ height: 240 }}
          image="/assets/after-the-rain-th.jpg"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
           <img src={info.Icon} alt="image from weatherAPI.com" /> 
           {info.Location.city}, {info.Location.region}, {info.Location.country}
          </Typography>
            
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>Timezone:</strong> {info.Location.time_zone_id}
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>Weather:</strong> {info.Weather} ({info.IsDay === "yes" ? "Day" : "Night"})  
          </Typography>
          

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>Temperature:</strong> {info.Temperature}°C  
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>Humidity:</strong> {info.Humidity}%  
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>Pressure:</strong> {info.Pressure} hPa | <strong>UV Index:</strong> {info.UV_Index}  
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>Visibility:</strong> {info.Visibility} km  
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>Wind:</strong> {info.Wind.wind_speed} km/h {info.Wind.wind_dir}  
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <div className="air-quality">
              <strong>Air Quality:</strong>
              <div className="aq-cards">
                <span className="aq-card">CO: {info.Airquality.co}</span>
                <span className="aq-card">NO₂: {info.Airquality.no2}</span>
                <span className="aq-card">O₃: {info.Airquality.o3}</span>
                <span className="aq-card">SO₂: {info.Airquality.so2}</span>
              </div>
            </div>
 
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>Astro:</strong> 
              <span className="aq-card">Sunrise {info.Astro.sunrise}</span>
              <span className="aq-card">Sunset {info.Astro.sunset}</span>
          </Typography>
        </CardContent>

        <CardActions style={{ marginLeft: "300px" }}>
          <Button size="small">Share</Button>
          <Button size="small">Learn More</Button>
        </CardActions>
      </Card>
    </div>
  );
}
