import { useState } from "react";
import { registerUser } from "../api";
import { useNavigate, Link } from "react-router-dom";

export default function Register({ darkMode }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser({ name, email, password });
      alert("Registration Successful!");
      navigate("/login");
    } catch (err) {
      alert("Registration Failed");
    }
  };

  const textColor = darkMode ? "#ffffff" : "#0f172a";
  const cardBg = darkMode ? "rgba(255, 255, 255, 0.02)" : "#f8fafc";
  const cardBorder = darkMode ? "rgba(255, 255, 255, 0.05)" : "rgba(15, 23, 42, 0.08)";
  const inputBg = darkMode ? "#131921" : "#ffffff";
  const inputBorder = darkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(15, 23, 42, 0.15)";

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "90vh", backgroundColor: darkMode ? "#0b0f19" : "#ffffff", padding: "20px", transition: "all 0.3s ease" }}>
      <div style={{ background: cardBg, border: `1px solid ${cardBorder}`, padding: "40px", borderRadius: "24px", width: "100%", maxWidth: "420px", boxShadow: "0 20px 40px rgba(0,0,0,0.05)" }}>
        <h2 style={{ fontSize: "28px", fontWeight: "800", color: textColor, marginBottom: "8px", textAlign: "center" }}>Create Account</h2>
        <p style={{ color: "#ff9900", fontSize: "14px", textAlign: "center", marginBottom: "32px", fontWeight: "500" }}>Join us to explore the premium drops</p>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label style={{ display: "block", color: textColor, fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>Full Name</label>
            <input type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required 
              style={{ width: "100%", padding: "12px 16px", borderRadius: "12px", background: inputBg, border: `1px solid ${inputBorder}`, color: textColor, fontSize: "15px" }} />
          </div>
          <div>
            <label style={{ display: "block", color: textColor, fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>Email Address</label>
            <input type="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required 
              style={{ width: "100%", padding: "12px 16px", borderRadius: "12px", background: inputBg, border: `1px solid ${inputBorder}`, color: textColor, fontSize: "15px" }} />
          </div>
          <div>
            <label style={{ display: "block", color: textColor, fontSize: "14px", fontWeight: "600", marginBottom: "8px" }}>Password</label>
            <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required 
              style={{ width: "100%", padding: "12px 16px", borderRadius: "12px", background: inputBg, border: `1px solid ${inputBorder}`, color: textColor, fontSize: "15px" }} />
          </div>

          <button type="submit" style={{ background: "#ff9900", color: "#ffffff", border: "none", padding: "14px", borderRadius: "12px", fontSize: "15px", fontWeight: "700", cursor: "pointer", marginTop: "10px" }}>Sign Up</button>
        </form>

        <p style={{ marginTop: "24px", textAlign: "center", color: darkMode ? "#94a3b8" : "#64748b", fontSize: "14px" }}>
          Already have an account? <Link to="/login" style={{ color: "#ff9900", textDecoration: "none", fontWeight: "600" }}>Sign In</Link>
        </p>
      </div>
    </div>
  );
}