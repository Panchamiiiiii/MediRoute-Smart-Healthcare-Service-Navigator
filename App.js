import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

// Import all pages
import Nearby from "./Nearby";
import Price from "./Price";
import Ratings from "./Ratings";
import Distance from "./Distance";
import Slots from "./Slots";

function Home() {

  const navigate = useNavigate();

  const data = [
    {
      name: "Apollo Diagnostics",
      service: "MRI",
      price: 2500,
      rating: 4.5,
      distance: 2,
      slots: ["10:00 AM", "12:00 PM"]
    },
    {
      name: "City Scan Center",
      service: "CT Scan",
      price: 1800,
      rating: 4.2,
      distance: 3,
      slots: ["9:00 AM", "1:00 PM"]
    }
  ];

 <h2 style={{ textAlign: "center" }}>
  Select a feature to explore 🔍
</h2>

  // ✅ Correct paths for each icon
  const items = [
    { icon: "🏥", text: <h2>Nearby hospitals</h2>, path: "/nearby" },
    { icon: "💰", text: <h2>Price list</h2>, path: "/price" },
    { icon: "⭐", text: <h2>Ratings</h2>, path: "/ratings" },
    { icon: "📍", text: <h2>Distance</h2>, path: "/distance" },
    { icon: "📅", text: <h2>Available time slots</h2>, path: "/slots" }
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#e8c99f",
      padding: "30px",
      fontFamily: "Arial"
    }}>

      <h1 style={{ textAlign: "center" }}>
        🏥 Hospital Service Finder
      </h1>

     

      {/* ICON NAVIGATION */}
      <div style={{
        maxWidth: "600px",
        margin: "20px auto",
        background: "white",
        padding: "20px",
        borderRadius: "20px",
        boxShadow: "0 6px 15px rgba(0,0,0,0.1)"
      }}>
        {items.map((item, i) => (
          <div
            key={i}
            onClick={() => navigate(item.path)}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "15px",
              cursor: "pointer",
              padding: "10px",
              borderRadius: "10px",
              transition: "0.2s"
            }}
            onMouseOver={(e) => e.currentTarget.style.background = "#f5f5f5"}
            onMouseOut={(e) => e.currentTarget.style.background = "white"}
          >
            <div style={{
              width: "45px",
              height: "45px",
              background: "#f2f2f2",
              borderRadius: "12px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginRight: "15px"
            }}>
              {item.icon}
            </div>

            <span style={{ fontWeight: "600" }}>
              {item.text}
            </span>
          </div>
        ))}
      </div>

      

    </div>
  );
}

// ✅ ROUTING CONFIG (VERY IMPORTANT)
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nearby" element={<Nearby />} />
        <Route path="/price" element={<Price />} />
        <Route path="/ratings" element={<Ratings />} />
        <Route path="/distance" element={<Distance />} />
        <Route path="/slots" element={<Slots />} />
      </Routes>
    </Router>
  );
}