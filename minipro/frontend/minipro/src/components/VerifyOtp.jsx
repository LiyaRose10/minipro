import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();
  const username = location.state?.username || "";

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!otp) return alert("Enter OTP");
    if (!username) return alert("Username missing");

    try {
      const res = await axios.post("http://localhost:5000/verify-otp", {
        username,
        otp,
      });
      alert(res.data.message);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Verification failed");
    }
  };

  const handleResend = async () => {
    if (!username) return alert("Username missing");

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/resend-otp", {
        username,
      });
      alert(res.data.message);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to resend OTP");
    }
    setLoading(false);
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={{ color: "white", marginBottom: "20px" }}>Enter OTP</h2>

        <input
          style={inputStyle}
          type="text"
          placeholder="OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button style={verifyButtonStyle} onClick={handleVerify}>
          Verify OTP
        </button>

        <button
          style={resendButtonStyle}
          onClick={handleResend}
          disabled={loading}
        >
          {loading ? "Sending..." : "Resend OTP"}
        </button>
      </div>
    </div>
  );
}

/* ===== STYLES ===== */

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

const verifyButtonStyle = {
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

const resendButtonStyle = {
  width: "80%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "10px",
  border: "none",
  backgroundColor: "#8b0000", // darker red
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};

export default VerifyOtp;

