import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      style={{
        background: "#fff",
        borderRadius: "20px",
        overflow: "hidden",
        cursor: "pointer",
        boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
        transition: "0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-10px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0px)";
      }}
    >
      {/* Image */}
      <div
        style={{
          position: "relative",
          background: "#f8f8f8",
        }}
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{
            width: "100%",
            height: "240px",
            objectFit: "contain",
            padding: "20px",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: "15px",
            left: "15px",
            background: "#ff3b30",
            color: "#fff",
            padding: "6px 12px",
            borderRadius: "20px",
            fontWeight: "bold",
            fontSize: "13px",
          }}
        >
          {Math.round(product.discountPercentage)}% OFF
        </div>

        <div
          style={{
            position: "absolute",
            top: "15px",
            right: "15px",
            fontSize: "22px",
          }}
        >
          ❤️
        </div>
      </div>

      {/* Details */}
      <div style={{ padding: "18px" }}>
        <h3
          style={{
            fontSize: "18px",
            marginBottom: "10px",
            height: "50px",
          }}
        >
          {product.title}
        </h3>

        <p style={{ color: "#777", marginBottom: "6px" }}>
          {product.brand}
        </p>

        <p
          style={{
            color: "#ff9800",
            fontWeight: "bold",
            marginBottom: "10px",
          }}
        >
          ⭐ {product.rating}
        </p>

        <h2
          style={{
            color: "#ff6b35",
            marginBottom: "15px",
          }}
        >
          ₹ {product.price}
        </h2>

        <button
          style={{
            width: "100%",
            padding: "12px",
            border: "none",
            borderRadius: "10px",
            background: "#ff6b35",
            color: "white",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default ProductCard;