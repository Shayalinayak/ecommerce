import { useContext } from "react";
import { CartContext } from "../context/Cartcontext";
import Navbar from "../components/Navbar";

function Cart() {
  const { cart, clearCart } = useContext(CartContext);

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);

  const gst = subtotal * 0.18;

  const delivery = cart.length ? 50 : 0;

  const total = subtotal + gst + delivery;

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "40px",
        }}
      >
        <h1>Shopping Cart</h1>

        {cart.length === 0 ? (
          <h2>Your Cart is Empty</h2>
        ) : (
          <>
            {cart.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  marginBottom: "20px",
                  background: "#fff",
                  padding: "15px",
                  borderRadius: "10px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  width="120"
                />

                <div>
                  <h3>{item.title}</h3>
                  <p>₹ {item.price}</p>
                  <p>⭐ {item.rating}</p>
                </div>
              </div>
            ))}

            <hr />

            <h3>Subtotal : ₹ {subtotal.toFixed(2)}</h3>

            <h3>GST (18%) : ₹ {gst.toFixed(2)}</h3>

            <h3>Delivery : ₹ {delivery}</h3>

            <hr />

            <h2>Total : ₹ {total.toFixed(2)}</h2>

            <button
              style={{
                padding: "15px 30px",
                background: "#ff6b35",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontSize: "18px",
                cursor: "pointer",
                marginTop: "20px",
              }}
            >
              Proceed to Checkout
            </button>

            <button
              onClick={clearCart}
              style={{
                marginLeft: "15px",
                padding: "15px 30px",
                background: "red",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              Empty Cart
            </button>
          </>
        )}
      </div>
    </>
  );
}

export default Cart;