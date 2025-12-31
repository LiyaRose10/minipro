import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!name || !email || !username || !password)
      return alert("Please fill all fields");

    try {
      const res = await axios.post("http://localhost:5000/register", {
        name,
        email,
        username,
        password,
      });

      alert(res.data.message);
      navigate("/verify-otp", {
        state: { username: res.data.username || username },
      });
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={{ color: "white", marginBottom: "20px" }}>Register</h2>

        <input
          style={inputStyle}
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          style={inputStyle}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          style={inputStyle}
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          style={inputStyle}
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={buttonStyle} onClick={handleRegister}>
          Register
        </button>
      </div>
    </div>
  );
}

/* 🔵🔴 SAME COLOR PALETTE AS LOGIN */

const pageStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  backgroundColor: "#0a1a2f", // dark blue
};

const cardStyle = {
  width: "400px",
  padding: "30px",
  borderRadius: "20px",
  backgroundColor: "#112b46", // deep blue
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const inputStyle = {
  width: "80%",
  padding: "10px",
  margin: "8px 0",
  borderRadius: "10px",
  border: "none",
  outline: "none",
};

const buttonStyle = {
  width: "80%",
  padding: "10px",
  marginTop: "15px",
  borderRadius: "10px",
  border: "none",
  backgroundColor: "#d62828", // red
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};

export default Register;
