import "./productPage.css";
import { useParams } from "react-router-dom";
import products from "./data";
import { Container, Row, Col } from "react-bootstrap";

function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2>Produit introuvable</h2>;

  return (
    <Container className="products">
      <Row className="align-items-center justify-content-center mb-5">
        <Col lg={4} md={6}>
          <div className="img-bloc">
            <img src={product.image} alt={product.name} />
          </div>
        </Col>
        <Col lg={4} md={6} className="bloc-content">
          {product.isSale && (
            <p className="sale-badge">{product.salePercent}% OFF</p>
          )}
          <div className="bloc-name">
            <h2>{product.name}</h2>
            <p className="price">${product.price}.00</p>
          </div>
          <h3>Short Description:</h3>
          <p className="description">{product.description}</p>
          <div className="buttons">
            <button className="btn hero-btn buy">Buy Now</button>
            <button className="btn hero-btn add">Add to cart</button>
          </div>
        </Col>
      </Row>
      <div className="description-product">
        <h4>Product Description</h4>
        <p>
          The ceramic cylinder planters come with a wooden stand to help elevate
          your plants off the ground. The ceramic cylinder planters come with a
          wooden stand to help elevate your plants off the ground. Lorem ipsum
          dolor sit amet, consectetur adipiscing elit. Nam fringilla augue nec
          est tristique auctor. Donec non est at libero vulputate rutrum. Morbi
          ornare lectus quis justo gravida semper. Nulla tellus mi, vulputate
          adipiscing cursus eu, suscipit id nulla.
        </p>
        <p>
          Pellentesque aliquet, sem eget laoreet ultrices, ipsum metus feugiat
          sem, quis fermentum turpis eros eget velit. Donec ac tempus ante.
          Fusce ultricies massa massa. Fusce aliquam, purus eget sagittis
          vulputate, sapien libero hendrerit est, sed commodo augue nisi non
          neque. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
          tempor, lorem et placerat vestibulum, metus nisi posuere nisl, in
          accumsan elit odio quis mi. Cras neque metus, consequat et blandit et,
          luctus a nunc. Etiam gravida vehicula tellus, in imperdiet ligula
          euismod eget. The ceramic cylinder planters come with a wooden stand
          to help elevate your plants off the ground.
        </p>
        <h5>Living Room:</h5>
        <p>
          The ceramic cylinder planters come with a wooden stand to help elevate
          your plants off the ground. The ceramic cylinder planters come with a
          wooden stand to help elevate your plants off the ground. Lorem ipsum
          dolor sit amet, consectetur adipiscing elit.
        </p>
        <h5>Dining Room:</h5>
        <p>
          The benefits of houseplants are endless. In addition to cleaning the
          air of harmful toxins, they can help to improve your mood, reduce
          stress and provide you with better sleep. Fill every room of your home
          with houseplants and their restorative qualities will improve your
          life.
        </p>
        <h5>Office:</h5>
        <p>
          The ceramic cylinder planters come with a wooden stand to help elevate
          your plants off the ground. The ceramic cylinder planters come with a
          wooden stand to help elevate your plants off the ground. Lorem ipsum
          dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>
    </Container>
  );
}

export default ProductPage;
