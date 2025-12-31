/*import React from "react";
import { useLocation } from "react-router-dom";

function Home() {
  const location = useLocation();
  const user = location.state?.user;

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
      {user ? <h1>Welcome, {user.name}!</h1> : <h1>Welcome to Home Page</h1>}
    </div>
  );
}

export default Home;
*/

import React from "react";
import Navbar from "./Navbar";
import homeBg from "../assets/home-bg.jpg"; // relative to Home.jsx

function Home() {
  return (
    <div style={{
      height: "100vh",
      width: "100%",
      backgroundImage: `url(${homeBg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      flexDirection: "column"
    }}>
      <Navbar />
      <div style={{
        flex: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textAlign: "center",
        fontSize: "3rem",
        fontWeight: "bold",
        textShadow: "2px 2px 5px black"
      }}>
        Hello! We're thrilled you're here.
      </div>
    </div>
  );
}

export default Home;

