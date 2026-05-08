import { Col, Container, Row } from "react-bootstrap";
import DefaultWeather from "./DefaultWeather";

const Home = () => {
  return (
    <Container fluid>
      <div className="bg-primary w-25 rounded mt-2 d-block">
        <h2 className="fw-bold text-white text-center">IL METEO IN ITALIA</h2>
      </div>
      <Row className="justify-content-around mb-5 mt-1 g-2">
        <Col xs={6} md={4} lg={2}>
          <DefaultWeather loc="Roma" country="IT" />
        </Col>
        <Col xs={6} md={4} lg={2}>
          <DefaultWeather loc="Torino" country="IT" />
        </Col>
        <Col xs={6} md={4} lg={2}>
          <DefaultWeather loc="Milano" country="IT" />
        </Col>

        <Col xs={6} md={4} lg={2}>
          <DefaultWeather loc="Lamezia Terme" country="IT" />
        </Col>
      </Row>

      <div className="bg-primary w-25 rounded mt-2 ">
        <h2 className="fw-bold text-white text-center">IL METEO NEL MONDO</h2>
      </div>
      <Row className="justify-content-around mb-5 mt-1 g-1">
        <Col xs={6} md={4} lg={2}>
          <DefaultWeather loc="Londra" country="GB" />
        </Col>
        <Col xs={6} md={4} lg={2}>
          <DefaultWeather loc="New York" country="US" />
        </Col>
        <Col xs={6} md={4} lg={2}>
          <DefaultWeather loc="Parigi" country="FR" />
        </Col>
        <Col xs={6} md={4} lg={2}>
          <DefaultWeather loc="Budapest" country="HU" />
        </Col>
      </Row>
    </Container>
  );
};
export default Home;
