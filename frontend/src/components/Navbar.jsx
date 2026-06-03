import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar({ darkMode, setDarkMode }) {
  const { cart } = useCart();

  // Premium Theme Controls for Navbar
  const navBg = darkMode ? "rgba(19, 25, 33, 0.85)" : "rgba(255, 255, 255, 0.85)";
  const navBorder = darkMode ? "rgba(255, 255, 255, 0.06)" : "rgba(15, 23, 42, 0.08)";
  const textColor = darkMode ? "#ffffff" : "#0f172a";

  return (
    <nav style={{
      position: "sticky", top: 0, left: 0, right: 0, zIndex: 999,
      background: navBg, backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
      borderBottom: `1px solid ${navBorder}`,
      padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center",
      transition: "all 0.3s ease"
    }}>
      
      {/* BRAND LOGO */}
      <Link to="/" style={{ textDecoration: "none" }}>
        <span style={{ fontSize: "22px", fontWeight: "800", color: textColor, letterSpacing: "-0.02em" }}>
          MATRIX<span style={{ color: "#ff9900" }}>.</span>
        </span>
      </Link>

      {/* NAVIGATION LINKS & UTILITIES */}
      <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
        
        {/* HOMEPAGE LINK */}
        <Link to="/" style={{ 
          textDecoration: "none", color: textColor, fontSize: "14px", fontWeight: "600",
          opacity: 0.8, transition: "opacity 0.2s" 
        }} onMouseEnter={(e) => e.currentTarget.style.opacity = 1} onMouseLeave={(e) => e.currentTarget.style.opacity = 0.8}>
          Shop
        </Link>

        {/* ⚡ THE MISSING ADMIN OPTION BUTTON */}
        <Link to="/admin" style={{ 
          textDecoration: "none", color: "#ff9900", fontSize: "13px", fontWeight: "700",
          background: "rgba(255, 153, 0, 0.1)", padding: "6px 12px", borderRadius: "8px",
          textTransform: "uppercase", letterSpacing: "0.05em", transition: "all 0.2s"
        }} onMouseEnter={(e) => { e.currentTarget.style.background = "#ff9900"; e.currentTarget.style.color = "#ffffff"; }} onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255, 153, 0, 0.1)"; e.currentTarget.style.color = "#ff9900"; }}>
          ⚙️ Admin
        </Link>

        {/* SHOPPING BAG COUNTER LINK */}
        <Link to="/cart" style={{ textDecoration: "none", position: "relative", display: "flex", alignItems: "center" }}>
          <span style={{ fontSize: "19px" }}>🛍️</span>
          {cart.length > 0 && (
            <span style={{
              position: "absolute", top: "-6px", right: "-8px",
              background: "#ff9900", color: "#ffffff", fontSize: "10px", fontWeight: "700",
              width: "16px", height: "16px", borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 2px 5px rgba(255,153,0,0.4)"
            }}>
              {cart.length}
            </span>
          )}
        </Link>

        {/* THEME TOGGLE SWITCH ELEMENT */}
        <button 
          onClick={() => setDarkMode(!darkMode)}
          style={{
            background: "transparent", border: "none", fontSize: "18px", cursor: "pointer",
            padding: "4px", display: "flex", alignItems: "center"
          }}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

      </div>
    </nav>
  );
}