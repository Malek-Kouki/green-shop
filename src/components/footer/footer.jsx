import "./footer.css";
import { Container, Row, Col } from "react-bootstrap";
import facebook from "../../assets/facebook.svg";
import instagram from "../../assets/instagram.svg";
import twitter from "../../assets/twitter.svg";
import linkedin from "../../assets/linkedin.svg";
import youtube from "../../assets/youtube.svg";
import paypal from "../../assets/paypal.png";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="main-footer">
      <Container className="footer-top">
        <Row>
          <Col lg={8}>
            <Row>
              <Col md={4}>
                <h6>My Account</h6>
                <ul>
                  <li>
                    <Link to="/">My Account</Link>
                  </li>
                  <li>
                    <Link to="/">Our stores</Link>
                  </li>
                  <li>
                    <Link to="/">Contact us</Link>
                  </li>
                  <li>
                    <Link to="/">Career</Link>
                  </li>
                  <li>
                    <Link to="/">Specials</Link>
                  </li>
                </ul>
              </Col>
              <Col md={4}>
                <h6>Help & Guide</h6>
                <ul>
                  <li>
                    <Link to="/">Help Center</Link>
                  </li>
                  <li>
                    <Link to="/">How to Buy</Link>
                  </li>
                  <li>
                    <Link to="/">Shipping & Delivery</Link>
                  </li>
                  <li>
                    <Link to="/">Product Policy</Link>
                  </li>
                  <li>
                    <Link to="/">How to Return</Link>
                  </li>
                </ul>
              </Col>
              <Col md={4}>
                <h6>Categories</h6>
                <ul>
                  <li>
                    <Link to="/">House Plants</Link>
                  </li>
                  <li>
                    <Link to="/">Potter Plants</Link>
                  </li>
                  <li>
                    <Link to="/">Seeds</Link>
                  </li>
                  <li>
                    <Link to="/">Small Plants</Link>
                  </li>
                  <li>
                    <Link to="/">Accessories</Link>
                  </li>
                </ul>
              </Col>
            </Row>
          </Col>
          <Col md={4}>
            <h6>Social Media</h6>
            <div className="social-icons">
              <Link to="/">
                <div className="facebook icon">
                  <img src={facebook} alt="facebook" />
                </div>
              </Link>

              <Link to="/">
                <div className="instagram icon">
                  <img src={instagram} alt="instagram" />
                </div>
              </Link>

              <Link to="/">
                <div className="twitter icon">
                  <img src={twitter} alt="twitter" />
                </div>
              </Link>

              <Link to="/">
                <div className="linkedin icon">
                  <img src={linkedin} alt="linkedin" />
                </div>
              </Link>

              <Link to="/">
                <div className="youtube icon">
                  <img src={youtube} alt="youtube" />
                </div>
              </Link>
            </div>
            <h6 className="payment">We accept</h6>
            <img src={paypal} alt="paypal" />
          </Col>
        </Row>
      </Container>
      <Container>
        <div className="footer-bottom">
          © 2026 GreenShop. All Rights Reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
