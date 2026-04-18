import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import RadarRating from "./RadarRating";


export default function ProductDetail() {
    const [product, setProduct] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [totalRating, setTotalRating] = useState(null);
    const defaultRating = {
        total_rating: 0,
        price_rating: 0,
        quality_rating: 0,
        functionality_rating: 0,
        design_rating: 0,
        brand_rating: 0,
        ergonomics_rating: 0,
    };

    const { product_id } = useParams();

    const [showReviews, setShowReviews] = useState(false);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    

    useEffect(() => {
        async function fetchProduct() {
        try {
            setLoading(true);

            const res = await fetch(`http://127.0.0.1:8000/api/v1/product/${product_id}/`);

            if (!res.ok) {
            throw new Error("Can't get product");
            }

            const data = await res.json();
            setProduct(data.products);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
        }

        fetchProduct();
    }, [product_id]);

    


    useEffect(() => {
        async function fetchProductReviews() {
        try {
            const res = await fetch(`http://127.0.0.1:8000/api/v1/product/review/${product_id}/`);

            if (!res.ok) {
            throw new Error("Can't get product reviews");
            }

            const data = await res.json();
            setReviews(data.reviews ?? []);
        } catch (err) {
            setError(err.message);
        }
        }

        fetchProductReviews();
    }, [product_id]);


    useEffect(() => {
    async function fetchProductTotalRating() {
        try {
        const res = await fetch(
            `http://127.0.0.1:8000/api/v1/product/review/${product_id}/total/`
        );

        if (!res.ok) {
            throw new Error("Can't get product total rating");
        }

        const data = await res.json();
        setTotalRating(data.total_rating ?? defaultRating);
        } catch (err) {
        setError(err.message);
        }
    }

    fetchProductTotalRating();
    }, [product_id]);


    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
    if (!product) return <p>No product found</p>;

    return (
        <div>
        <h2>{product.name}</h2>
        <p>Price: {product.price}</p>

        <div style={{
        marginTop: "16px",
        padding: "16px",
        border: "1px solid #e5e5e5",
        borderRadius: "12px",
        backgroundColor: "#fafafa"
        }}>
        <h3 style={{ marginBottom: "12px" }}>Total Rating: {totalRating.total_rating}</h3>

        {totalRating ? (
            <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
            }}>
            <RadarRating review={totalRating} />
            </div>
        ) : (
            <p style={{
            color: "#888",
            fontStyle: "italic"
            }}>
            No rating data available
            </p>
        )}
        </div>

        <h3>Reviews</h3>

        <button onClick={() => setShowReviews(prev => !prev)}>
            {showReviews ? "Hide reviews" : "Show reviews"}
        </button>

        {showReviews && (
            <div>
                {reviews.length === 0 ? (
                <p>No reviews</p>
                ) : (
                reviews.map((review, index) => (
                    <div key={index} style={{ border: "1px solid #ccc", margin: "10px 0", padding: "10px" }}>
                        <p>Price: {review.price_rating}</p>
                        <p>Quality: {review.quality_rating}</p>
                        <p>Functionality: {review.functionality_rating}</p>
                        <p>Design: {review.design_rating}</p>
                        <p>Brand: {review.brand_rating}</p>
                        <p>Ergonomics: {review.ergonomics_rating}</p>
                    </div>
                ))
                )}
            </div>
        )}
    </div>
  );
}