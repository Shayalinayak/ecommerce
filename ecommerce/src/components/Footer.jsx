function Footer() {
  return (
    <footer
      style={{
        background: "#222",
        color: "white",
        textAlign: "center",
        padding: "30px",
        marginTop: "50px",
      }}
    >
      <h2>🛍️ ShopSphere</h2>

      <p>Your One Stop Shopping Destination</p>

      <hr
        style={{
          margin: "20px auto",
          width: "60%",
          borderColor: "#555",
        }}
      />

      <p>Developed using React • Vite • React Router • DummyJSON API</p>

      <p style={{ marginTop: "15px" }}>
        © 2026 ShopSphere. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;