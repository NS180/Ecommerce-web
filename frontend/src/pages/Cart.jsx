import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart({ darkMode }) {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Dynamic colors based on theme
  const textColor = darkMode ? "#ffffff" : "#0f172a";
  const subTextColor = darkMode ? "#94a3b8" : "#64748b";
  const cardBg = darkMode ? "rgba(255, 255, 255, 0.02)" : "#f8fafc";
  const cardBorder = darkMode ? "rgba(255, 255, 255, 0.05)" : "rgba(15, 23, 42, 0.08)";

  if (cart.length === 0) {
    return (
      <div style={{ padding: "80px 24px", textAlign: "center", backgroundColor: darkMode ? "#0b0f19" : "#ffffff", minHeight: "90vh", color: textColor, transition: "all 0.3s ease" }}>
        <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "16px" }}>Your Bag is Empty</h2>
        <p style={{ color: subTextColor, marginBottom: "24px" }}>Looks like you haven't added anything to your cart yet.</p>
        <Link to="/" style={{ backgroundColor: "#ff9900", color: "#ffffff", padding: "12px 24px", borderRadius: "12px", textDecoration: "none", fontWeight: "700", display: "inline-block" }}>Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px 24px", backgroundColor: darkMode ? "#0b0f19" : "#ffffff", minHeight: "90vh", color: textColor, transition: "all 0.3s ease" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "32px", fontWeight: "800", marginBottom: "32px" }}>Shopping Bag</h1>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" }}>
          {cart.map((item) => (
            <div key={item._id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: cardBg, border: `1px solid ${cardBorder}`, padding: "20px", borderRadius: "18px", gap: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                <img src={item.image} alt={item.name} style={{ width: "80px", height: "80px", objectFit: "contain", borderRadius: "12px", backgroundColor: darkMode ? "transparent" : "#ffffff" }} />
                <div>
                  <h3 style={{ fontSize: "18px", fontWeight: "600", margin: "0 0 6px 0" }}>{item.name}</h3>
                  <p style={{ color: "#ff9900", fontWeight: "700", margin: 0 }}>₹{item.price.toLocaleString("en-IN")}</p>
                </div>
              </div>

              {/* Quantity Controls */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <button onClick={() => updateQuantity(item._id, item.quantity - 1)} style={{ background: darkMode ? "#232f3e" : "#e2e8f0", color: textColor, border: "none", width: "32px", height: "32px", borderRadius: "8px", cursor: "pointer", fontWeight: "700" }}>-</button>
                <span style={{ fontSize: "16px", fontWeight: "600" }}>{item.quantity}</span>
                <button onClick={() => updateQuantity(item._id, item.quantity + 1)} style={{ background: darkMode ? "#232f3e" : "#e2e8f0", color: textColor, border: "none", width: "32px", height: "32px", borderRadius: "8px", cursor: "pointer", fontWeight: "700" }}>+</button>
                <button onClick={() => removeFromCart(item._id)} style={{ background: "transparent", color: "#ef4444", border: "none", marginLeft: "12px", cursor: "pointer", fontSize: "14px", fontWeight: "600" }}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        {/* Total & Checkout */}
        <div style={{ marginTop: "40px", borderTop: `1px solid ${cardBorder}`, paddingTop: "24px", textAlign: "right" }}>
          <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "16px" }}>Subtotal: <span style={{ color: "#ff9900" }}>₹{totalPrice.toLocaleString("en-IN")}</span></h2>
          <button style={{ backgroundColor: "#ff9900", color: "#ffffff", border: "none", padding: "14px 36px", borderRadius: "14px", fontSize: "16px", fontWeight: "700", cursor: "pointer" }}>Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
}