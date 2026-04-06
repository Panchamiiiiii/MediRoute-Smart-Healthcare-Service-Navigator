import { useState } from "react";

export default function Ratings() {
  const hospitals = [
    {
      name: "Apollo Diagnostics",
      image: "https://res.cloudinary.com/digicomm/image/upload/t_full-banner-xlarge/news-magazine/2021/_assets/lab-students-2.jpg",
      reviews: [
        "Great service!", "Very clean facility", "Quick reports", "Helpful staff",
        "Affordable pricing", "Experienced doctors", "Good hygiene", "Fast service",
        "Friendly staff", "Highly recommended"
      ]
    },
    {
      name: "City Scan Center",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118",
      reviews: [
        "Affordable tests", "Nice staff", "Clean place", "Quick results",
        "Good doctors", "Smooth process", "No waiting time", "Helpful support",
        "Accurate reports", "Good experience"
      ]
    }
  ];

  const [userReview, setUserReview] = useState("");
  const [selectedHospital, setSelectedHospital] = useState("");

  const handleSubmit = () => {
    if (!userReview || !selectedHospital) {
      alert("Please select hospital and write review");
      return;
    }

    alert("Review submitted successfully!");
    setUserReview("");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to right, #ffecd2, #fcb69f)",
      padding: "30px",
      fontFamily: "Segoe UI"
    }}>

      <h1 style={{ textAlign: "center" }}>
        ⭐ Hospital Reviews
      </h1>

      {/* Hospital Cards */}
      {hospitals.map((h, i) => (
        <div key={i} style={{
          background: "white",
          borderRadius: "15px",
          margin: "25px auto",
          maxWidth: "700px",
          overflow: "hidden",
          boxShadow: "0 6px 15px rgba(0,0,0,0.1)"
        }}>

          <img
            src={h.image}
            alt=""
            style={{ width: "100%", height: "300px", objectFit: "cover" }}
          />

          <div style={{ padding: "15px" }}>
            <h2>{h.name}</h2>

            {/* Reviews */}
            <div style={{
              maxHeight: "200px",
              overflowY: "auto",
              marginTop: "10px"
            }}>
              {h.reviews.map((r, index) => (
                <p key={index} style={{
                  background: "#f4f4f4",
                  padding: "8px",
                  borderRadius: "8px",
                  marginBottom: "8px"
                }}>
                  ⭐ {r}
                </p>
              ))}
            </div>

          </div>
        </div>
      ))}

      {/* Add Review Section */}
      <div style={{
        background: "white",
        maxWidth: "700px",
        margin: "30px auto",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0 6px 15px rgba(0,0,0,0.1)"
      }}>

        <h2>Add Your Review</h2>

        <select
          onChange={(e) => setSelectedHospital(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            marginBottom: "10px"
          }}
        >
          <option value="">Select Hospital</option>
          {hospitals.map((h, i) => (
            <option key={i}>{h.name}</option>
          ))}
        </select>

        <textarea
          placeholder="Write your review..."
          value={userReview}
          onChange={(e) => setUserReview(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            height: "80px"
          }}
        />

        <br /><br />

        <button
          onClick={handleSubmit}
          style={{
            width: "100%",
            padding: "12px",
            background: "#ff7e5f",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold"
          }}
        >
          Submit Review
        </button>

      </div>

    </div>
  );
}