import "./bloc.css";
import { Container, Row, Col } from "react-bootstrap";
import plant01 from "../../assets/plant01.png";
import plant02 from "../../assets/plant02.png";

function Bloc() {
  return (
    <Container className="bloc-plants">
      <Row className="plants">
        <Col lg={6}>
          <div className="bloc-plant">
            <div className="bloc-img">
              <img src={plant01} alt="plant01" className="plant01" />
            </div>
            <div className="bloc-body">
              <h3>Summer cactus & succulents</h3>
              <p>
                We are an online plant shop offering a wide range of cheap and
                trendy plants
              </p>
              <button className="btn hero-btn">Find More</button>
            </div>
          </div>
        </Col>
        <Col lg={6}>
          <div className="bloc-plant">
            <div className="bloc-img">
              <img src={plant02} alt="plant02" className="plant02" />
            </div>
            <div className="bloc-body">
              <h3>Styling Trends & much more</h3>
              <p>
                We are an online plant shop offering a wide range of cheap and
                trendy plants
              </p>
              <button className="btn hero-btn">Find More</button>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Bloc;
