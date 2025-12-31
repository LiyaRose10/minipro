/*import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    try {
      // Call backend login API
      const res = await axios.post("http://localhost:5000/login", { username, password });

      // If login succeeded, backend returns user with is_verified
      alert(`Welcome ${res.data.user.name}!`);
      navigate("/home"); // Redirect to Home page
    } catch (err) {
      const msg = err.response?.data?.message;

      // If server says "Please verify your account with OTP first", redirect to OTP page
      if (msg === "Please verify your account with OTP first") {
        alert("You must verify your account via OTP first!");
        navigate("/verify-otp", { state: { username } });
        return;
      }

      alert(msg || "Login failed");
    }
  };

  const container = {
    width: "100vw",
    height: "100vh",
    background: "#6a4ff7",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  const circle = {
    width: "450px",
    height: "450px",
    background: "#0fa36b",
    borderRadius: "50%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px",
  };

  const input = {
    width: "70%",
    padding: "10px",
    margin: "6px 0",
    borderRadius: "20px",
    border: "none",
    outline: "none",
  };

  const button = {
    width: "70%",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "20px",
    border: "none",
    background: "white",
    color: "#0fa36b",
    fontWeight: "bold",
    cursor: "pointer",
  };

  const text = { color: "white", marginTop: "10px" };
  const link = { color: "white", fontWeight: "bold" };

  return (
    <div style={container}>
      <div style={circle}>
        <h2 style={{ color: "white" }}>Login</h2>

        <input
          style={input}
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          style={input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={button} onClick={handleLogin}>Login</button>

        <p style={text}>
          Don’t have an account?{" "}
          <Link to="/register" style={link}>Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
*/

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!username || !password) return alert("Please enter username and password");

    try {
      const res = await axios.post("http://localhost:5000/login", { username, password });
      alert(`Welcome ${res.data.user.name}!`);
      navigate("/home", { state: { user: res.data.user } });
    } catch (err) {
      const msg = err.response?.data?.message;
      if (msg === "Please verify your account with OTP first") {
        alert("You must verify your account via OTP first!");
        navigate("/verify-otp", { state: { username } });
        return;
      }
      alert(msg || "Login failed");
    }
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={{ color: "white", marginBottom: "20px" }}>Login</h2>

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

        <button style={buttonStyle} onClick={handleLogin}>Login</button>

        <p style={{ color: "white", marginTop: "10px" }}>
          Don’t have an account?{" "}
          <Link to="/register" style={linkStyle}>Register</Link>
        </p>
      </div>
    </div>
  );
}

/* 🔵🔴 COLOR CHANGES ONLY BELOW */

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
  backgroundColor: "#112b46", // slightly lighter blue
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

const linkStyle = {
  color: "#d62828", // red
  fontWeight: "bold",
};

export default Login;

