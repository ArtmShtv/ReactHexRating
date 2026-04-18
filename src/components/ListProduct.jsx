import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


export default function ListProduct() {
    const[products, setProducts] = useState([]);
    const[loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        async function fetchProducts() {
            try {
                setLoading(true);

                const res = await fetch("http://127.0.0.1:8000/api/v1/product/");

                if (!res.ok) {
                    throw new Error("Cant get products");
                }

                const data = await res.json();
                setProducts(data.products);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
    
    return (
        <>
        {products.map((product, index) => (
                <div
                    key={index}
                    onClick={() => navigate(`/product/${product.id}`)}
                    style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px 14px",
                    border: "1px solid #cfcdcd",
                    borderRadius: 10,
                    background: "white",
                    cursor: "pointer",
                    transition: "background 0.15s ease",
                    }}
                >
                    <div style={{ fontSize: 14 }}>
                    <span style={{ color: "#888", marginRight: 6 }}>{product.id}.</span>
                    {product.name}
                    </div>

                    <div style={{ fontSize: 13, color: "#555" }}>
                    {product.price}₽ ·{" "}
                    <span style={{ color: "#f5a623" }}>{product.overall_rating}⭐</span>
                    </div>
                </div>
            ))}
        </>
    )
};
