import "./contact.css";
import { Container, Row, Col } from "react-bootstrap";
import logo from "../../assets/logo.svg";
import location from "../../assets/location.svg";
import message from "../../assets/message.svg";
import calling from "../../assets/calling.svg";
import { Link } from "react-router-dom";

function Contact() {
  return (
    <Container className="contact py-4">
      <Row className="align-items-center">
        <Col lg={8}>
          <Row className="align-items-center">
            <Col md={4}>
              <Link to="/">
                <img src={logo} alt="logo" className="logo" />
              </Link>
            </Col>
            <Col md={4}>
              <div className="bloc-contact">
                <img src={location} alt="location" />
                <p>70 West Buckingham Ave. Farmingdale, NY 11735</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="bloc-contact">
                <img src={message} alt="message" />
                <p>contact@greenshop.com</p>
              </div>
            </Col>
          </Row>
        </Col>
        <Col lg={4}>
          <div className="bloc-contact call">
            <img src={calling} alt="calling" />
            <p>+88 01911 717 490</p>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Contact;
