import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Main() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/view");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.log("Error fetching products", err);
      }
    };
    getProducts();
  }, []);

  const goToAdd = () => {
    navigate("/add");
  };

  const addToCart = (item) => {
    if (cart.find((p) => p._id === item._id)) {
      alert("Product already in cart");
      return;
    }
    setCart([...cart, item]);
    alert(item.name + " added to cart");
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>Product List</h1>

      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Search product here"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: 8, width: "90%", maxWidth: 250, borderRadius: 6, border: "1px solid #ccc" }}
        />
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20 }}>
        {filtered.map((p) => (
          <div
            key={p._id}
            style={{
              border: "1px solid #ddd",borderRadius: 10,
              padding: 15,width: 220, textAlign: "center", boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={`http://localhost:5000/uploads/${p.image}`}
              alt={p.name}
              style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 8 }}
            />
            <h3>{p.name}</h3>
            <p style={{ fontWeight: "bold", color: "green" }}>₹{p.price}</p>
            <button
              onClick={() => addToCart(p)}
              style={{
                padding: "8px 12px",marginTop: 10,backgroundColor: "#28a745",
                color: "white",border: "none",borderRadius: 6,cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 30 }}>
        <button
          onClick={goToAdd}
          style={{
            padding: "10px 20px",fontSize: 16,borderRadius: 8,
            border: "none",cursor: "pointer",backgroundColor: "#007bff", color: "white",
          }}
        >
          Add Product
        </button>
      </div>

      {cart.length > 0 && (
        <div style={{ marginTop: 30, textAlign: "center" }}>
          <h3>Cart Items ({cart.length})</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.map((p) => (
              <li key={p._id}>
                {p.name} - ₹{p.price}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Main;
