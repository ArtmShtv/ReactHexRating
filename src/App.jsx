import { useEffect, useState } from "react";
import CreateProduct from "./components/CreateProduct";

function App() {
  const [products, setProducts] = useState([]);

  const loadProducts = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/v1/product/");
    const data = await res.json();
    setProducts(data.products);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const addProductOptimistic = (product) => {
    setProducts((prev) => [product, ...prev]);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Products</h1>

      <CreateProduct onCreated={addProductOptimistic} />

      <hr />

      {products.map((p, i) => (
        <div key={i} style={{ border: "1px solid #ccc", margin: 5, padding: 10 }}>
          <div>Name: {p.name}</div>
          <div>Price: {p.price}</div>
          <div>Rating: {p.overall_rating}</div>
        </div>
      ))}
    </div>
  );
}

export default App;