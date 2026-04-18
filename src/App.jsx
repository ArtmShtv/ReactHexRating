import { Routes, Route } from "react-router-dom";
import ListProduct from "./components/ListProduct";
import ProductDetail from "./components/ProductDetail";

function App() {
  return (
    <Routes>
      <Route path="/" element={<ListProduct />} />
      <Route path="/product/:product_id/" element={<ProductDetail />} />
    </Routes>
  );
}

export default App;