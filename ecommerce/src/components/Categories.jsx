function Categories({ setSelectedCategory }) {
  const categories = [
    "All",
    "beauty",
    "fragrances",
    "furniture",
    "groceries",
    "kitchen-accessories",
    "mens-shirts",
    "mens-shoes",
    "womens-dresses",
    "womens-shoes",
  ];

  return (
    <div
      style={{
        display: "flex",
        gap: "15px",
        overflowX: "auto",
        padding: "15px 25px",
        background: "#fff",
        borderBottom: "1px solid #ddd",
      }}
    >
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          style={{
            border: "none",
            background: "#f3f3f3",
            padding: "10px 18px",
            borderRadius: "20px",
            cursor: "pointer",
          }}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default Categories;