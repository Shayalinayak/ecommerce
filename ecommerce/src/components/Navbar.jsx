import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/Cartcontext";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 40px",
        background: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        position: "sticky",
top: 0,
zIndex: 1000,
background: "#fff",
boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{
          color: "#ff6b35",
          margin: 0,
        }}
      >
        🛍️ ShopSphere
      </h2>

      <div
        style={{
          display: "flex",
          gap: "30px",
          fontSize: "18px",
        }}
      >
        <Link to="/">Home</Link>

        <Link to="/">Products</Link>

        <Link to="/cart">
          🛒 Cart ({cart.length})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;