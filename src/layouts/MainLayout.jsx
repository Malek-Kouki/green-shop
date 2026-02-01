import Header from "../components/header/header";
import Newsletter from "../components/newsletter/newsletter";
import Contact from "../components/contact/contact";
import Footer from "../components/footer/footer";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Newsletter />
      <Contact />
      <Footer />
    </>
  );
}

export default MainLayout;
