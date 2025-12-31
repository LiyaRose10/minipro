import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
const navigate = useNavigate();

const handleLogout = () => {
    navigate("/"); // redirect to login
};

return (
    <nav style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#155572ff",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 1000
    }}>
    <div style={{ fontWeight: "bold", fontSize: "1.5rem" }}>MiniPro</div>
    <div>
        <Link to="/home" style={{ color: "white", margin: "0 1rem", fontWeight: "bold", textDecoration: "none" }}>Home</Link>
        <Link to="/about" style={{ color: "white", margin: "0 1rem", fontWeight: "bold", textDecoration: "none" }}>About Us</Link>
        <Link to="/contact" style={{ color: "white", margin: "0 1rem", fontWeight: "bold", textDecoration: "none" }}>Contact</Link>
        <button
        onClick={handleLogout}
        style={{
            marginLeft: "1rem",
            padding: "0.4rem 0.8rem",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "white",
            color: "#189dc6ff",
            fontWeight: "bold",
            cursor: "pointer"
        }}
        >
        Logout
        </button>
    </div>
    </nav>
);
}

export default Navbar;
