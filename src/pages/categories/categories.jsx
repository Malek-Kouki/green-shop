import "./categories.css";
import { useState } from "react";
import Sidebar from "./sidebar";
import ProductGrid from "./productGrid";

function Categories() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-lg-3">
          <Sidebar />
        </div>

        <div className="col-lg-9 blocTabs">
          <ul className="nav nav-tabs category-tabs">
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "all" ? "active" : ""}`}
                onClick={() => setActiveTab("all")}
              >
                All Plants
              </button>
            </li>

            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "new" ? "active" : ""}`}
                onClick={() => setActiveTab("new")}
              >
                New Arrivals
              </button>
            </li>

            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "sale" ? "active" : ""}`}
                onClick={() => setActiveTab("sale")}
              >
                Sale
              </button>
            </li>
          </ul>

          <ProductGrid activeTab={activeTab} />
        </div>
      </div>
    </div>
  );
}

export default Categories;
