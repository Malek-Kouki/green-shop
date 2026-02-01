import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/home/home";
import Shop from "./pages/shop/shop";
import PlantCare from "./pages/plantCare/plantCare";
import Blogs from "./pages/blogs/blogs";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop/*" element={<Shop />} />
        <Route path="/plant-care" element={<PlantCare />} />
        <Route path="/blogs" element={<Blogs />} />
      </Route>
    </Routes>
  );
}

export default App;
