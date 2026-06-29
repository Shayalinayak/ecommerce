import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { CartContext } from "../context/Cartcontext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) {
    return (
      <>
        <Navbar />
        <h2 style={{ textAlign: "center", marginTop: "100px" }}>
          Loading...
        </h2>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background: "#f5f7fa",
          padding: "40px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "50px",
            background: "#fff",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            maxWidth: "1000px",
            width: "100%",
          }}
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            style={{
              width: "350px",
              borderRadius: "10px",
            }}
          />

          <div style={{ flex: 1 }}>
            <h1>{product.title}</h1>

            <h2 style={{ color: "#ff6b35" }}>₹ {product.price}</h2>

            <p>
              <strong>Brand:</strong> {product.brand}
            </p>

            <p>
              <strong>Category:</strong> {product.category}
            </p>

            <p>
              <strong>Rating:</strong> ⭐ {product.rating}
            </p>

            <p>
              <strong>Stock:</strong> {product.stock}
            </p>

            <p style={{ marginTop: "20px", lineHeight: "1.7" }}>
              {product.description}
            </p>

            <button
              onClick={() => {
                addToCart(product);
                alert("Product Added to Cart");
              }}
              style={{
                marginTop: "25px",
                padding: "12px 25px",
                background: "#ff6b35",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetails;