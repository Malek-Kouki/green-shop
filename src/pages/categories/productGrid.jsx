import { Link } from "react-router-dom";
import products from "./data";
import "./productGrid.css";

function ProductGrid({ activeTab }) {
  const filteredProducts = products.filter((product) => {
    if (activeTab === "new") return product.isNew;
    if (activeTab === "sale") return product.isSale;
    return true;
  });

  return (
    <div className="row bloc-card">
      {filteredProducts.map((item) => (
        <div className="col-md-4 mb-4" key={item.id}>
          <Link
            to={`/shop/${item.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div className="card product-card position-relative">
              {item.isSale && (
                <span className="sale-badge">{item.salePercent}% OFF</span>
              )}

              <img src={item.image} alt={item.name} className="img-fluid" />

              <div className="card-body">
                <h6 className="mb-1">{item.name}</h6>
                <p className="price">${item.price}.00</p>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
