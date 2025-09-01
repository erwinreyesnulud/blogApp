import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { token, setToken } = useContext(AuthContext);
  const navigate = useNavigate();  // <-- add this

  const handleLogout = () => {
    setToken(null); // clears token everywhere
    navigate("/login"); // redirect after logout
  };

  const linkStyle = {
    color: "#fff",
    textDecoration: "none",
    fontWeight: 500,
    opacity: 0.95,
  };

  return (
    <header style={{ background: "linear-gradient(90deg, #4CAF50, #2E8B57)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "1rem" }}>
        <div style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#fff" }}>
          📝 BlogApp
        </div>
        <div style={{ display: "flex", gap: "1.25rem" }}>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/posts" style={linkStyle}>Posts</Link>

          {!token ? (
            <>
              <Link to="/login" style={linkStyle}>Login</Link>
              <Link to="/register" style={linkStyle}>Register</Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "#ff4d4d",
                color: "#fff",
                border: "none",
                padding: "0.5rem 1rem",
                borderRadius: "6px"
              }}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
}