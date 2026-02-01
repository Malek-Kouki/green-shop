import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductGrid from "../categories/productGrid";
import ProductPage from "../categories/productPage";
import Container from "react-bootstrap/Container";

function Shop() {
  return (
    <Container className="py-5">
      <Routes>
        <Route path="/" element={<ProductGrid activeTab="all" />} />
        <Route path=":id" element={<ProductPage />} />
      </Routes>
    </Container>
  );
}

export default Shop;
