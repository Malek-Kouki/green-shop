import "./hero.css";
import slide from "../../assets/slide1.png";
import { Container, Row, Col } from "react-bootstrap";

function Hero() {
  return (
    <section className="hero-wrapper">
      <Container>
        <Row className="align-items-center">
          <Col lg={7}>
            <span className="welcome">Welcome to GreenShop</span>
            <h1>
              Let's Make a Better <span>Planet</span>
            </h1>
            <p>
              We are an online plant shop offering a wide range of cheap and
              trendy plants. Use our plants to create an unique Urban Jungle.
              Order your favorite plants!
            </p>
            <button className="btn hero-btn">SHOP NOW</button>
          </Col>
          <Col lg={5}>
            <img src={slide} alt="slide" className="slide img-fluid" />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Hero;
