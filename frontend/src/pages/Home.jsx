import { useEffect, useState } from "react";
import { fetchProducts } from "../api";
import { useCart } from "../context/CartContext";

export default function Home({ darkMode }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetchProducts()
      .then((res) => {
        setProducts(res.data);
        setFilteredProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch failure:", err);
        setLoading(false);
      });
  }, []);

  // Extract unique categories dynamically from real data
  const uniqueCategories = ["All", ...new Set(products.map((p) => p.category).filter(Boolean))];

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === "All") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.category === category));
    }
  };

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "70vh" }}>
        <div style={{ width: "40px", height: "40px", border: "3px solid rgba(56, 189, 248, 0.2)", borderTop: "3px solid #ff9900", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  const textColor = darkMode ? "#ffffff" : "#0f172a";
  const subTextColor = darkMode ? "#94a3b8" : "#475569";
  const cardBg = darkMode ? "rgba(255, 255, 255, 0.02)" : "#ffffff";
  const cardBorder = darkMode ? "rgba(255, 255, 255, 0.05)" : "rgba(15, 23, 42, 0.08)";
  const shadowStyle = darkMode ? "0 20px 40px rgba(0, 0, 0, 0.3)" : "0 10px 30px rgba(15, 23, 42, 0.04)";
  const drawerBg = darkMode ? "#111827" : "#ffffff";
  const imageBoxBg = darkMode ? "rgba(255, 255, 255, 0.02)" : "#f8fafc";

  // Dynamic Amazon Suggestions matching category
  const suggestedProducts = products.filter(
    (p) => selectedProduct && p.category === selectedProduct.category && p._id !== selectedProduct._id
  );

  return (
    <div style={{ 
      padding: "40px 24px", minHeight: "100vh",
      backgroundColor: darkMode ? "#0b0f19" : "#ffffff",
      transition: "all 0.3s ease", position: "relative", overflowX: "hidden"
    }}>
      
      {/* HEADER */}
      <div style={{ marginBottom: "32px", textAlign: "center" }}>
        <span style={{ 
          color: "#ff9900", fontSize: "12px", fontWeight: "700", letterSpacing: "0.2em", textTransform: "uppercase",
          background: "rgba(255, 153, 0, 0.08)", padding: "6px 16px", borderRadius: "20px", display: "inline-block", marginBottom: "16px"
        }}>
          Premium Marketplace
        </span>
        <h1 style={{ fontSize: "38px", fontWeight: "800", color: textColor, margin: "0 0 12px 0", letterSpacing: "-0.02em" }}>
          Explore Products<span style={{ color: "#ff9900" }}>.</span>
        </h1>
      </div>

      {/* DYNAMIC CATEGORIES PILLS */}
      <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "44px", flexWrap: "wrap" }}>
        {uniqueCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            style={{
              padding: "8px 20px", borderRadius: "20px", fontSize: "13px", fontWeight: "600", cursor: "pointer",
              border: selectedCategory === cat ? "1px solid #ff9900" : `1px solid ${cardBorder}`,
              background: selectedCategory === cat ? "#ff9900" : (darkMode ? "rgba(255,255,255,0.04)" : "#f1f5f9"),
              color: selectedCategory === cat ? "#ffffff" : textColor,
              transition: "all 0.2s ease", textTransform: "capitalize"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div style={{ 
        display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "32px",              
        justifyContent: "center", justifyItems: "center", maxWidth: "1400px", margin: "0 auto"          
      }}>
        {filteredProducts.map((product) => (
          <div 
            key={product._id} 
            style={{ 
              background: cardBg, backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
              border: `1px solid ${cardBorder}`, borderRadius: "24px", padding: "18px", width: "250px", 
              display: "flex", flexDirection: "column", justifyContent: "space-between",
              boxShadow: shadowStyle, transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)", position: "relative"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.border = "1px solid rgba(255, 153, 0, 0.3)";
              e.currentTarget.querySelector('.prod-img').style.transform = "scale(1.04)";
              const badge = e.currentTarget.querySelector('.quick-view-badge');
              if(badge) { badge.style.opacity = "1"; badge.style.transform = "scale(1)"; }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.border = `1px solid ${cardBorder}`;
              e.currentTarget.querySelector('.prod-img').style.transform = "scale(1)";
              const badge = e.currentTarget.querySelector('.quick-view-badge');
              if(badge) { badge.style.opacity = "0"; badge.style.transform = "scale(0.8)"; }
            }}
          >
            <div style={{ width: "100%", height: "220px", overflow: "hidden", borderRadius: "18px", position: "relative", backgroundColor: darkMode ? "transparent" : "#f8fafc" }}>
              <img className="prod-img" src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "contain", transition: "transform 0.4s ease" }} />
              
              <div 
                className="quick-view-badge" onClick={() => setSelectedProduct(product)}
                style={{
                  position: "absolute", top: "12px", right: "12px", display: "flex", alignItems: "center", gap: "0px",
                  background: darkMode ? "rgba(15,23,42,0.8)" : "rgba(255,255,255,0.9)", backdropFilter: "blur(8px)",
                  border: `1px solid ${cardBorder}`, borderRadius: "20px", height: "36px", padding: "0 12px",
                  cursor: "pointer", opacity: 0, transform: "scale(0.8)", transition: "all 0.25s ease", overflow: "hidden", zIndex: 10
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#ff9900"; e.currentTarget.style.borderColor = "#ff9900"; e.currentTarget.style.gap = "6px";
                  const textSpan = e.currentTarget.querySelector('.tooltip-text');
                  if(textSpan) { textSpan.style.width = "65px"; textSpan.style.opacity = "1"; }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = darkMode ? "rgba(15,23,42,0.8)" : "rgba(255,255,255,0.9)"; e.currentTarget.style.borderColor = cardBorder; e.currentTarget.style.gap = "0px";
                  const textSpan = e.currentTarget.querySelector('.tooltip-text');
                  if(textSpan) { textSpan.style.width = "0px"; textSpan.style.opacity = "0"; }
                }}
              >
                <span className="tooltip-text" style={{ fontSize: "11px", fontWeight: "700", color: "#ffffff", textTransform: "uppercase", width: "0px", opacity: 0, overflow: "hidden", transition: "all 0.25s ease", whiteSpace: "nowrap" }}>Quick View</span>
                <span style={{ fontSize: "13px", display: "flex", alignItems: "center", color: darkMode ? "#fff" : "#0f172a" }}>👁️</span>
              </div>
            </div>

            <div style={{ marginTop: "16px", padding: "0 4px" }}>
              <span style={{ fontSize: "11px", color: "#ff9900", fontWeight: "600", textTransform: "uppercase" }}>{product.category}</span>
              <h3 style={{ fontSize: "16px", fontWeight: "600", color: textColor, margin: "2px 0 6px 0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{product.name}</h3>
              <p style={{ fontSize: "18px", fontWeight: "700", color: "#ff9900", margin: "0 0 12px 0" }}>₹{product.price.toLocaleString("en-IN")}</p>
            </div>

            <button 
              onClick={() => addToCart(product)}
              style={{ background: darkMode ? "#ffffff" : "#0f172a", color: darkMode ? "#0b0f19" : "#ffffff", border: "none", borderRadius: "12px", padding: "10px 0", fontWeight: "700", fontSize: "13px", cursor: "pointer", width: "100%", transition: "all 0.2s ease" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#ff9900"; e.currentTarget.style.color = "#ffffff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = darkMode ? "#ffffff" : "#0f172a"; e.currentTarget.style.color = darkMode ? "#0b0f19" : "#ffffff"; }}
            >
              Add to Bag
            </button>
          </div>
        ))}
      </div>

      {/* QUICK VIEW PANEL COMPONENT */}
      {selectedProduct && (
        <>
          <div onClick={() => setSelectedProduct(null)} style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", backgroundColor: "rgba(0, 0, 0, 0.5)", backdropFilter: "blur(4px)", zIndex: 9999 }} />
          <div style={{
            position: "fixed", top: 0, right: 0, width: "100%", maxWidth: "460px", height: "100vh",
            backgroundColor: drawerBg, borderLeft: `1px solid ${cardBorder}`, zIndex: 10000,
            display: "flex", flexDirection: "column", animation: "slideIn 0.3s ease-out"
          }}>
            <style>{`@keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }`}</style>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px", borderBottom: `1px solid ${cardBorder}` }}>
              <span style={{ fontSize: "13px", fontWeight: "700", color: "#ff9900", textTransform: "uppercase" }}>Product Overview</span>
              <button onClick={() => setSelectedProduct(null)} style={{ background: "transparent", color: textColor, border: "none", fontSize: "20px", cursor: "pointer" }}>✕</button>
            </div>

            <div style={{ padding: "24px", overflowY: "auto", flex: 1, display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ width: "100%", height: "240px", background: imageBoxBg, borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", padding: "12px", border: `1px solid ${cardBorder}` }}>
                <img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              </div>
              
              <div>
                <span style={{ fontSize: "11px", color: "#ff9900", fontWeight: "700", textTransform: "uppercase" }}>{selectedProduct.category}</span>
                <h2 style={{ fontSize: "22px", fontWeight: "800", color: textColor, margin: "4px 0 6px 0" }}>{selectedProduct.name}</h2>
                <p style={{ fontSize: "20px", fontWeight: "800", color: "#ff9900", margin: 0 }}>₹{selectedProduct.price.toLocaleString("en-IN")}</p>
              </div>

              {/* ACTUAL DESCRIPTION SECTION */}
              <div style={{ borderTop: `1px solid ${cardBorder}`, paddingTop: "16px" }}>
                <h4 style={{ fontSize: "13px", fontWeight: "700", color: textColor, marginBottom: "6px", textTransform: "uppercase" }}>Description</h4>
                <p style={{ color: subTextColor, fontSize: "14px", margin: 0, lineHeight: "1.5" }}>
                  {selectedProduct.description || "No specific overview text provided for this batch drop essence profile."}
                </p>
              </div>

              {/* DYNAMIC SPECS / HIGHLIGHTS FIELD */}
              {selectedProduct.highlights && selectedProduct.highlights.length > 0 && (
                <div style={{ borderTop: `1px solid ${cardBorder}`, paddingTop: "16px" }}>
                  <h4 style={{ fontSize: "13px", fontWeight: "700", color: textColor, marginBottom: "8px", textTransform: "uppercase" }}>Key Features</h4>
                  <ul style={{ color: subTextColor, fontSize: "13px", paddingLeft: "18px", margin: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
                    {selectedProduct.highlights.map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                </div>
              )}


              {suggestedProducts.length > 0 && (
                <div style={{ borderTop: `1px solid ${cardBorder}`, paddingTop: "16px" }}>
                  <h4 style={{ fontSize: "12px", fontWeight: "700", color: textColor, marginBottom: "12px", textTransform: "uppercase" }}>Customers also viewed</h4>
                  <div style={{ display: "flex", gap: "12px", overflowX: "auto", paddingBottom: "8px" }}>
                    {suggestedProducts.map((suggested) => (
                      <div 
                        key={suggested._id} onClick={() => setSelectedProduct(suggested)}
                        style={{
                          background: darkMode ? "rgba(255,255,255,0.01)" : "#f8fafc",
                          border: `1px solid ${cardBorder}`, borderRadius: "12px", padding: "8px",
                          minWidth: "110px", width: "110px", cursor: "pointer", textAlign: "center"
                        }}
                      >
                        <div style={{ width: "100%", height: "70px", marginBottom: "6px", background: darkMode ? "transparent" : "#ffffff", borderRadius: "6px" }}>
                          <img src={suggested.image} alt={suggested.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                        </div>
                        <p style={{ fontSize: "11px", fontWeight: "600", color: textColor, margin: "0 0 2px 0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{suggested.name}</p>
                        <p style={{ fontSize: "11px", fontWeight: "700", color: "#ff9900", margin: 0 }}>₹{suggested.price.toLocaleString("en-IN")}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div style={{ padding: "20px 24px", borderTop: `1px solid ${cardBorder}`, backgroundColor: drawerBg }}>
              <button 
                onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}
                style={{ width: "100%", background: "#ff9900", color: "#ffffff", border: "none", padding: "14px", borderRadius: "12px", fontSize: "15px", fontWeight: "700", cursor: "pointer" }}
              >
                Add to Shopping Bag
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}