import "./sidebar.css";
import superSale from "../../assets/super-sale.png";

const Sidebar = () => {
  return (
    <div>
      <div className="top-bloc">
        <h6>Categories</h6>
        <ul className="list-unstyled">
          <li className="d-flex justify-content-between">
            House Plants <span>(33)</span>
          </li>
          <li className="d-flex justify-content-between">
            Potter Plants <span>(12)</span>
          </li>
          <li className="d-flex justify-content-between">
            Seeds <span>(65)</span>
          </li>
          <li className="d-flex justify-content-between">
            Small Plants <span>(39)</span>
          </li>
          <li className="d-flex justify-content-between">
            Big Plants <span>(23)</span>
          </li>
          <li className="d-flex justify-content-between">
            Succulents <span>(17)</span>
          </li>
          <li className="d-flex justify-content-between">
            Trerrariums <span>(19)</span>
          </li>
          <li className="d-flex justify-content-between">
            Gardening<span>(13)</span>
          </li>
          <li className="d-flex justify-content-between">
            Accessories <span>(18)</span>
          </li>
        </ul>
      </div>
      <div className="bloc-img">
        <img src={superSale} alt="super-sale" className=" img-fluid" />
      </div>
    </div>
  );
};

export default Sidebar;
