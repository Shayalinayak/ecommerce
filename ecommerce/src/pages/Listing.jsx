import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

function Listing() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=194")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  if (loading) {
    return (
      <>
        <Navbar />
        <Hero />
        <h2
          style={{
            textAlign: "center",
            marginTop: "80px",
          }}
        >
          Loading Products...
        </h2>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <Hero />

      <Categories setSelectedCategory={setSelectedCategory} />

      <div
        style={{
          padding: "30px",
          background: "#f5f7fb",
          minHeight: "100vh",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "18px 25px",
            fontSize: "18px",
            borderRadius: "50px",
            border: "1px solid #ddd",
            outline: "none",
            boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
            background: "#fff",
            marginBottom: "35px",
          }}
        />

        <h2
          style={{
            fontSize: "40px",
            marginBottom: "30px",
            color: "#222",
          }}
        >
          🔥 Featured Products ({filteredProducts.length})
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))",
            gap: "30px",
          }}
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Listing;