import "./header.css";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import logo from "../../assets/logo.svg";
import search from "../../assets/search.svg";
import basket from "../../assets/basket.svg";
import login from "../../assets/logout.svg";

import { NavLink } from "react-router-dom";

function GreenshopNavbar() {
  return (
    <Navbar expand="lg" className="py-3 main-navbar fixed-top bg-white">
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          <img src={logo} alt="logo" className="logo" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" />

        <Navbar.Collapse id="main-nav">
          <Nav className="mx-auto">
            <Nav.Link as={NavLink} to="/" className="nav-item-link">
              Home
            </Nav.Link>

            <Nav.Link as={NavLink} to="/shop" className="nav-item-link">
              Shop
            </Nav.Link>

            <Nav.Link as={NavLink} to="/plant-care" className="nav-item-link">
              Plant Care
            </Nav.Link>

            <Nav.Link as={NavLink} to="/blogs" className="nav-item-link">
              Blogs
            </Nav.Link>
          </Nav>

          <div className="d-flex align-items-center buttonBloc">
            <Button className="navButton">
              <img src={search} alt="search" className="search" />
            </Button>

            <Button className="navButton">
              <img src={basket} alt="basket" className="basket" />
            </Button>

            <Button className="d-flex align-items-center loginButton">
              <img src={login} alt="login" className="login" />
              <div>Login</div>
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default GreenshopNavbar;
