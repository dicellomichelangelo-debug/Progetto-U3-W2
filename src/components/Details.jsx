import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Spinner,
  Alert,
  Button,
} from "react-bootstrap";

const Details = () => {
  const { city, country } = useParams();
  const navigate = useNavigate();

  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = "41f25849576ade0bd5b6b1fb55b11baf";

  useEffect(() => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=${API_KEY}&units=metric&lang=it`,
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            "Impossibile recuperare i dettagli per questa città.",
          );
        }
        return response.json();
      })
      .then((data) => {
        setWeatherData(data);
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [city]);

  if (loading)
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
      </Container>
    );

  if (error)
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
        <Button onClick={() => navigate("/")}>Torna alla Home</Button>
      </Container>
    );

  return (
    <Container className="mt-5">
      <Button variant="primary" className="mb-4" onClick={() => navigate("/")}>
        &larr; Torna indietro
      </Button>

      <Card className="shadow text-center bg-light">
        <Card.Header as="h2" className="bg-primary text-white">
          Dettagli Meteo: {weatherData.name} ({weatherData.sys.country})
        </Card.Header>
        <Card.Body>
          <Row className="align-items-center">
            <Col md={6}>
              <img
                src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png`}
                alt="meteo-icon"
              />
              <h3 className="display-4">
                {Math.round(weatherData.main.temp)}°C
              </h3>
              <p className="text-capitalize h4 text-muted">
                {weatherData.weather[0].description}
              </p>
            </Col>

            <Col md={6}>
              <div className="text-start p-3">
                <p>
                  <strong>Percepita:</strong>{" "}
                  {Math.round(weatherData.main.feels_like)}°C
                </p>
                <p>
                  <strong>Umidità:</strong> {weatherData.main.humidity}%
                </p>
                <p>
                  <strong>Pressione:</strong> {weatherData.main.pressure} hPa
                </p>
                <p>
                  <strong>Vento:</strong> {weatherData.wind.speed} m/s
                </p>
                <p>
                  <strong>Visibilità:</strong> {weatherData.visibility / 1000}{" "}
                  km
                </p>
              </div>
            </Col>
          </Row>
        </Card.Body>
        <Card.Footer className="text-muted">
          Ultimo aggiornamento: {new Date().toLocaleTimeString()}
        </Card.Footer>
      </Card>
    </Container>
  );
};

export default Details;
