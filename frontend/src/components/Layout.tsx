import { Outlet } from "react-router-dom";
import Header from "./Header/Header";
import Footer from "./Footer";

function Layout() {
  return (
    <div className="overflow-hidden">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

export default Layout;
