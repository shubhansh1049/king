import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Add() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    price: "",
    image: null
  });

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setFormData({
        ...formData,
        image: e.target.files[0]
      });
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.id || !formData.name || !formData.price || !formData.image) {
      alert("All fields are required");
      return;
    }

    const data = new FormData();
    data.append("id", formData.id);
    data.append("name", formData.name);
    data.append("price", formData.price);
    data.append("image", formData.image);

    try {
      const response = await fetch("http://localhost:5000/add", {
        method: "POST",
        body: data
      });

      const result = await response.json();

      if (response.ok) {
        alert("Product Added Successfully");
        navigate("/");
      } else {
        alert(result.message || "Failed to add product");
      }

    } catch (error) {
      console.log("Error:", error);
      alert("Server error");
    }
  };

  return (
    <div style={{
      display: "flex",justifyContent: "center",
      alignItems: "center", height: "100vh", fontFamily: "Arial"
    }}>
      <div style={{
        width: "350px", padding: "30px", borderRadius: "10px",boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Add Product
        </h2>

        <form
          onSubmit={handleSubmit}
          encType="multipart/form-data"
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
        >

          <input
            type="number"
            name="id"
            placeholder="Enter Id"
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="price"
            placeholder="Enter Price"
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              padding: "10px",backgroundColor: "#007bff",color: "white", border: "none",
              borderRadius: "6px",cursor: "pointer",fontSize: "16px"
            }}
          >
            Add Product
          </button>

        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "8px", borderRadius: "5px",  border: "1px solid #ccc"
};

export default Add;
