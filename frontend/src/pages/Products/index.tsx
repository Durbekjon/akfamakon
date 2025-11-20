import { Route, Routes } from "react-router-dom";
import SingleProduct from "./pages/SingleProduct";
import Products from "./Products";

function index() {
  return (
    <Routes>
      <Route index element={<Products />} />
      <Route path=":id" element={<SingleProduct />} />
    </Routes>
  );
}

export default index;
