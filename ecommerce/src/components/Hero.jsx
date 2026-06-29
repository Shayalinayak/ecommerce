function Hero() {
  return (
    <div
      style={{
        height: "500px",
        background:
          "linear-gradient(135deg,#ff6b35,#ff914d,#ffd166)",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        color: "white",
        padding: "50px",
      }}
    >
      <div style={{ maxWidth: "550px" }}>
        <h1
          style={{
            fontSize: "60px",
            marginBottom: "20px",
            fontWeight: "bold",
          }}
        >
          Shop Smarter.
        </h1>

        <h1
          style={{
            fontSize: "60px",
            marginTop: "-15px",
            fontWeight: "bold",
          }}
        >
          Live Better.
        </h1>

        <p
          style={{
            fontSize: "22px",
            margin: "25px 0",
          }}
        >
          Discover 190+ premium products with amazing offers and
          lightning-fast delivery.
        </p>

        <button
          style={{
            padding: "16px 40px",
            fontSize: "18px",
            background: "white",
            color: "#ff6b35",
            border: "none",
            borderRadius: "40px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Explore Products →
        </button>
      </div>

      <div>
        <div
          style={{
            fontSize: "180px",
          }}
        >
          🛒
        </div>
      </div>
    </div>
  );
}

export default Hero;
    