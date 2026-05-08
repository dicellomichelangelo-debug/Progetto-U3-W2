import { Col, Container, Form, Navbar, Row } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
const NavbarC = function () {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      navigate(`/Details/${query}`);
      setQuery("");
    }
  };
  return (
    <Navbar className="bg-primary">
      <Container fluid>
        <Navbar.Brand
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
          className="text-white shadow px-2 rounded fw-bold"
        >
          <img
            src="https://cdn.meteocons.com/3.0.0-next.10/svg/fill/clear-day.svg"
            style={{ width: "30px" }}
          ></img>{" "}
          EpiWeather
        </Navbar.Brand>
        <Navbar.Toggle />
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col xs="auto">
              <Form.Control
                type="text"
                placeholder="Cerca una località es. Roma,It"
                className=" mr-sm-2 border-secondary"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </Col>
          </Row>
        </Form>
      </Container>
    </Navbar>
  );
};
export default NavbarC;
