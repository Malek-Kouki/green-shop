import "./our-posts.css";
import { Container, Row, Col } from "react-bootstrap";
import product01 from "../../assets/product01.png";
import product02 from "../../assets/product02.png";
import product03 from "../../assets/product03.png";
import product04 from "../../assets/product04.png";

function OurPosts() {
  return (
    <Container className="blog">
      <div className="text-content">
        <h2>Our Blog Posts</h2>
        <p>
          We are an online plant shop offering a wide range of cheap and trendy
          plants.
        </p>
      </div>
      <Row>
        <Col lg={3} md={6}>
          <div className="card product-card position-relative">
            <img
              src={product01}
              alt="product01"
              className="product01 img-fluid"
            />

            <div className="card-body">
              <span className="date clamp-1">
                September 12 I Read in 6 minutes
              </span>
              <h6 className="clamp-2">Cactus & Succulent Care Tips</h6>
              <p className="clamp-2">
                Cacti are succulents are easy care plants for any home or patio.
              </p>
              <button className="btn hero-btn">Read More</button>
            </div>
          </div>
        </Col>
        <Col lg={3} md={6}>
          <div className="card product-card position-relative">
            <img
              src={product02}
              alt="product02"
              className="product02 img-fluid"
            />

            <div className="card-body">
              <span className="date clamp-1">
                September 13 I Read in 2 minutes
              </span>
              <h6 className="clamp-2">Top 10 Succulents for Your Home</h6>
              <p className="clamp-2">
                Best in hanging baskets. Prefers medium to high light.
              </p>
              <button className="btn hero-btn">Read More</button>
            </div>
          </div>
        </Col>
        <Col lg={3} md={6}>
          <div className="card product-card position-relative">
            <img
              src={product03}
              alt="product03"
              className="product03 img-fluid"
            />

            <div className="card-body">
              <span className="date clamp-1">
                September 15 I Read in 3 minutes
              </span>
              <h6 className="clamp-2">Cacti & Succulent Care Tips</h6>
              <p className="clamp-2">
                Cacti and succulents thrive in containers and because most are..
              </p>
              <button className="btn hero-btn">Read More</button>
            </div>
          </div>
        </Col>
        <Col lg={3} md={6}>
          <div className="card product-card position-relative">
            <img
              src={product04}
              alt="product04"
              className="product04 img-fluid"
            />

            <div className="card-body">
              <span className="date clamp-1">
                September 15 I Read in 2 minutes
              </span>
              <h6 className="clamp-2">Best Houseplants Room by Room</h6>
              <p className="clamp-2">
                The benefits of houseplants are endless. In addition to..
              </p>
              <button className="btn hero-btn">Read More</button>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default OurPosts;
