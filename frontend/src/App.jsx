import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import { useCart } from "./context/CartContext";

export default function App() {
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const user = JSON.parse(localStorage.getItem("user"));
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // High-reliability simple state tracking
  const [darkMode, setDarkMode] = useState(true);

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload();
  };

  // Local style variables for Navbar only
  const navBg = darkMode ? "#131921" : "#ffffff";
  const navText = darkMode ? "#ffffff" : "#0f172a";
  const borderStyle = darkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid rgba(15, 23, 42, 0.08)";

  return (
    <Router>
      <div style={{ 
        backgroundColor: darkMode ? "#0b0f19" : "#ffffff", 
        minHeight: "100vh", 
        width: "100vw",
        color: darkMode ? "#ffffff" : "#0f172a",
        margin: 0,
        padding: 0,
        transition: "background-color 0.3s ease",
        fontFamily: "system-ui, -apple-system, sans-serif",
        overflowX: "hidden"
      }}>
        
        {/* ORIGINAL STICKY NAVIGATION BAR */}
        <nav style={{ 
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "16px 24px", 
          backgroundColor: navBg, 
          borderBottom: borderStyle,
          position: "sticky", top: 0, zIndex: 999,
          boxShadow: darkMode ? "none" : "0 4px 12px rgba(0,0,0,0.03)"
        }}>
          {/* Left Block */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <button 
              onClick={() => setSidebarOpen(true)}
              style={{ background: "transparent", color: navText, border: "none", fontSize: "24px", cursor: "pointer" }}
            >
              ☰
            </button>
            <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "800" }}>
              <Link to="/" style={{ color: navText, textDecoration: "none", letterSpacing: "-0.03em" }}>
                MERN<span style={{ color: "#ff9900" }}>.store</span>
              </Link>
            </h2>
          </div>
          
          {/* Right Controls */}
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            
            {/* THEME TOGGLE SWITCH BUTTON */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              style={{
                background: darkMode ? "#232f3e" : "#f1f5f9",
                color: darkMode ? "#ffffff" : "#0f172a",
                border: "none",
                cursor: "pointer",
                padding: "8px 14px",
                borderRadius: "20px",
                fontSize: "13px",
                fontWeight: "600",
                display: "flex",
                alignItems: "center"
              }}
            >
              {darkMode ? "🌙 Dark" : "☀️ Light"}
            </button>

            <Link to="/" style={{ color: darkMode ? "#94a3b8" : "#475569", textDecoration: "none", fontSize: "15px", fontWeight: "600" }}>Shop</Link>
            
            {/* ⚡ NEW NAVBAR OPTION: Admin Link Direct Node */}
            <Link 
              to="/admin" 
              style={{ 
                color: "#ff9900", 
                textDecoration: "none", 
                fontSize: "13px", 
                fontWeight: "700",
                background: "rgba(255, 153, 0, 0.1)",
                padding: "6px 12px",
                borderRadius: "6px",
                textTransform: "uppercase",
                letterSpacing: "0.03em"
              }}
            >
              ⚙️ Admin
            </Link>
            
            {user ? (
              <span style={{ fontSize: "14px", color: "#ff9900", cursor: "pointer", fontWeight: "500" }} onClick={() => setSidebarOpen(true)}>
                Hi, {user.name} ▾
              </span>
            ) : (
              <Link to="/login" style={{ color: navText, textDecoration: "none", fontSize: "14px", fontWeight: "500" }}>Sign In</Link>
            )}

            <Link to="/cart" style={{ 
              color: "#ffffff", textDecoration: "none", fontSize: "15px", fontWeight: "700", 
              display: "flex", alignItems: "center", gap: "8px", backgroundColor: "#232f3e", padding: "8px 16px", borderRadius: "8px" 
            }}>
              🛒 Cart 
              <span style={{ background: "#ff9900", color: "#0f172a", borderRadius: "6px", padding: "2px 6px", fontSize: "12px", fontWeight: "800" }}>{totalItems}</span>
            </Link>
          </div>
        </nav>

        {/* SIDEBAR OVERLAY */}
        {sidebarOpen && (
          <div 
            onClick={() => setSidebarOpen(false)}
            style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 1000 }}
          />
        )}

        {/* SIDEBAR DRAWER */}
        <div style={{ 
          position: "fixed", top: 0, left: sidebarOpen ? 0 : "-360px", width: "300px", height: "100vh", 
          backgroundColor: darkMode ? "#1f2937" : "#ffffff", 
          borderRight: borderStyle,
          transition: "left 0.3s ease", zIndex: 1001, display: "flex", flexDirection: "column" 
        }}>
          <div style={{ backgroundColor: "#232f3e", padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "16px", fontWeight: "700", color: "#ffffff" }}>Hello, {user ? user.name : "Sign In"}</span>
            <button onClick={() => setSidebarOpen(false)} style={{ background: "transparent", color: "#ffffff", border: "none", fontSize: "20px", cursor: "pointer" }}>✕</button>
          </div>
          <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
            <Link to="/" onClick={() => setSidebarOpen(false)} style={{ color: darkMode ? "#fff" : "#0f172a", textDecoration: "none", fontWeight: "500" }}>🏠 Store Home</Link>
            
            {/* ⚡ NEW SIDEBAR OPTION: Quick access link */}
            <Link to="/admin" onClick={() => setSidebarOpen(false)} style={{ color: "#ff9900", textDecoration: "none", fontWeight: "600" }}>⚙️ Admin Dashboard</Link>
            
            <Link to="/cart" onClick={() => setSidebarOpen(false)} style={{ color: darkMode ? "#fff" : "#0f172a", textDecoration: "none", fontWeight: "500" }}>🛒 Shopping Bag</Link>
            
            {user && (
              <div style={{ borderTop: borderStyle, paddingTop: "14px", marginTop: "10px" }}>
                <span onClick={handleLogout} style={{ color: "#ef4444", cursor: "pointer", fontSize: "14px", fontWeight: "600" }}>Logout Account</span>
              </div>
            )}
          </div>
        </div>

        {/* PAGES MOUNT MOVER */}
        <Routes>
          <Route path="/" element={<Home darkMode={darkMode} />} />
          <Route path="/cart" element={<Cart darkMode={darkMode} />} />
          <Route path="/login" element={<Login darkMode={darkMode} />} />
          <Route path="/register" element={<Register darkMode={darkMode} />} />
          <Route path="/admin" element={<Admin darkMode={darkMode} />} />
        </Routes>

      </div>
    </Router>
  );
}