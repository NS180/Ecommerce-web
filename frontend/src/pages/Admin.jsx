import { useState } from "react";
import { addProduct } from "../api";

export default function Admin({ darkMode }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    color: "",        // Normal Single Color Input
    size: "",         // Normal Single Size Input
    description: ""
  });
  const [status, setStatus] = useState({ loading: false, msg: "", type: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.category || !formData.image) {
      setStatus({ loading: false, msg: "Please fill all required fields.", type: "error" });
      return;
    }

    setStatus({ loading: true, msg: "Dropping into Database...", type: "info" });
    try {
      await addProduct(formData);
      setStatus({ loading: false, msg: "⚡ Product Dropped Successfully!", type: "success" });
      setFormData({ name: "", price: "", category: "", image: "", color: "", size: "", description: "" }); // Reset
    } catch (err) {
      console.error(err);
      setStatus({ loading: false, msg: "Failed to add product. Check console.", type: "error" });
    }
  };

  const textColor = darkMode ? "#ffffff" : "#0f172a";
  const inputBg = darkMode ? "rgba(255, 255, 255, 0.03)" : "#f8fafc";
  const inputBorder = darkMode ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.1)";

  return (
    <div style={{
      minHeight: "100vh", padding: "60px 24px",
      backgroundColor: darkMode ? "#0b0f19" : "#ffffff", color: textColor,
      display: "flex", justifyContent: "center", alignItems: "center"
    }}>
      <div style={{
        width: "100%", maxWidth: "500px", padding: "40px", borderRadius: "24px",
        background: darkMode ? "rgba(255, 255, 255, 0.01)" : "#ffffff",
        border: `1px solid ${inputBorder}`,
        boxShadow: darkMode ? "0 25px 50px -12px rgba(0,0,0,0.5)" : "0 20px 40px rgba(0,0,0,0.05)"
      }}>
        
        <div style={{ marginBottom: "28px", textAlign: "center" }}>
          <h2 style={{ fontSize: "28px", fontWeight: "800", margin: "0 0 6px 0" }}>
            Admin Dashboard
          </h2>
          <p style={{ color: "#ff9900", fontSize: "13px", fontWeight: "600", textTransform: "uppercase" }}>
            Add New Product
          </p>
        </div>

        {status.msg && (
          <div style={{
            padding: "12px 16px", borderRadius: "12px", fontSize: "14px", fontWeight: "600", marginBottom: "20px",
            textAlign: "center",
            background: status.type === "success" ? "rgba(16, 185, 129, 0.1)" : "rgba(239, 68, 68, 0.1)",
            color: status.type === "success" ? "#10b981" : "#ef4444",
            border: `1px solid ${status.type === "success" ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)"}`
          }}>
            {status.msg}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600" }}>Product Name *</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g., Nike Shoes"
              style={{ padding: "12px 16px", borderRadius: "12px", background: inputBg, border: `1px solid ${inputBorder}`, color: textColor }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600" }}>Price (INR) *</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="e.g., 4999"
              style={{ padding: "12px 16px", borderRadius: "12px", background: inputBg, border: `1px solid ${inputBorder}`, color: textColor }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600" }}>Category *</label>
            <input type="text" name="category" value={formData.category} onChange={handleChange} placeholder="e.g., Sneakers"
              style={{ padding: "12px 16px", borderRadius: "12px", background: inputBg, border: `1px solid ${inputBorder}`, color: textColor }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600" }}>Image URL *</label>
            <input type="text" name="image" value={formData.image} onChange={handleChange} placeholder="https://example.com/image.jpg"
              style={{ padding: "12px 16px", borderRadius: "12px", background: inputBg, border: `1px solid ${inputBorder}`, color: textColor }} />
          </div>

          {/* Normal Simple Color and Size Row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label style={{ fontSize: "13px", fontWeight: "600" }}>Color</label>
              <input type="text" name="color" value={formData.color} onChange={handleChange} placeholder="e.g., Black"
                style={{ padding: "12px 16px", borderRadius: "12px", background: inputBg, border: `1px solid ${inputBorder}`, color: textColor }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label style={{ fontSize: "13px", fontWeight: "600" }}>Size</label>
              <input type="text" name="size" value={formData.size} onChange={handleChange} placeholder="e.g., UK-9"
                style={{ padding: "12px 16px", borderRadius: "12px", background: inputBg, border: `1px solid ${inputBorder}`, color: textColor }} />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600" }}>Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows="3" placeholder="Enter product description..."
              style={{ padding: "12px 16px", borderRadius: "12px", background: inputBg, border: `1px solid ${inputBorder}`, color: textColor, resize: "none", fontFamily: "inherit" }} />
          </div>

          <button type="submit" disabled={status.loading}
            style={{
              background: "#ff9900", color: "#ffffff", border: "none", padding: "14px", borderRadius: "14px",
              fontSize: "15px", fontWeight: "700", cursor: "pointer", marginTop: "10px"
            }}>
            {status.loading ? "Processing..." : "Launch Product"}
          </button>

        </form>
      </div>
    </div>
  );
}