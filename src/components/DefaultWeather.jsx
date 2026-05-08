import { useState, useEffect } from "react";
import { Card, Spinner, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const DefaultWeather = ({ loc, country }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const API_KEY = "41f25849576ade0bd5b6b1fb55b11baf";

  useEffect(() => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${loc},${country}&appid=${API_KEY}&units=metric`;
    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error("Città non trovata");
        return response.json();
      })
      .then((data) => {
        setWeatherData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [loc, country]);

  if (loading) return <Spinner animation="border" />;
  if (error) return <Alert variant="danger">Errore: {error}</Alert>;

  return (
    <Card
      onClick={() => navigate(`/Details/${loc}/${country}`)}
      className="shadow bg-primary border-white"
    >
      <Card.Img
        variant="top"
        src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
        style={{ width: "50%", margin: "0 auto" }}
      />
      <Card.Body className="text-center">
        <Card.Title>
          {weatherData.name}, {weatherData.sys.country}
        </Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          {weatherData.weather[0].description}
        </Card.Subtitle>
        <Card.Text style={{ fontWeight: "bold" }}>
          {Math.round(weatherData.main.temp)}°C
        </Card.Text>
        <div className="d-flex justify-content-between">
          <span>Min: {weatherData.main.temp_min}°</span>
          <span>Max: {weatherData.main.temp_max}°</span>
        </div>
      </Card.Body>
    </Card>
  );
};

export default DefaultWeather;
