import "./newsletter.css";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import Watering from "../../assets/watering.png";
import Plant from "../../assets/plant.png";

function Newsletter() {
  return (
    <Container className="newsletterBloc">
      <Row>
        <Col lg={8}>
          <Row>
            <Col md={4} className="footer-service">
              <div class="icon-box">
                <img src={Watering} alt="Watering" className="Watering" />
              </div>

              <h5>Garden Care</h5>
              <p>
                We are an online plant shop offering a wide range of cheap and
                trendy plants.
              </p>
            </Col>

            <Col md={4} className="footer-service">
              <div class="icon-box">
                <img src={Plant} alt="plant" className="plant" />
              </div>

              <h5>Plant Renovation</h5>
              <p>
                We are an online plant shop offering a wide range of cheap and
                trendy plants.
              </p>
            </Col>

            <Col md={4} className="footer-service no-line">
              <div class="icon-box">
                <img src={Watering} alt="Watering" className="Watering" />
              </div>

              <h5>Watering Garden</h5>
              <p>
                We are an online plant shop offering a wide range of cheap and
                trendy plants.
              </p>
            </Col>
          </Row>
        </Col>
        <Col lg={4} className="footer-newsletter">
          <h5>Would you like to join newsletters?</h5>
          <div className="newsletter">
            <Form.Control
              type="email"
              placeholder="enter your email address..."
            />
            <Button>Join</Button>
          </div>
          <p className="newsletter-text">
            We usually post offers and challenges in newsletter. We're your
            online houseplant destination. We offer a wide range of houseplants
            and accessories shipped directly from our (green) house to yours!
          </p>
        </Col>
      </Row>
    </Container>
  );
}

export default Newsletter;
