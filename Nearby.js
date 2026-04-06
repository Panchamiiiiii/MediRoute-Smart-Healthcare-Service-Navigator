const hospitals = [
  {
    name: "Apollo Diagnostics",
    image: "https://res.cloudinary.com/digicomm/image/upload/t_full-banner-xlarge/news-magazine/2021/_assets/lab-students-2.jpg",
    price: 2500,
    rating: 4.5,
    distance: 2,
    slots: ["10 AM", "12 PM"]
  },
  {
    name: "City Scan Center",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118",
    price: 1800,
    rating: 4.2,
    distance: 3,
    slots: ["9 AM", "1 PM"]
  }
];

export default function Nearby() {
  return (
    <div style={{ padding: "30px", background: "#84acd4", minHeight: "200vh" }}>
      <h1> Nearby Hospitals</h1>

      {hospitals.map((h, i) => (
        <div key={i} style={{
          background: "white",
          margin: "20px 0",
          borderRadius: "15px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          overflow: "hidden"
        }}>

          <img src={h.image} alt="" style={{ width: "100%", height: "400px", objectFit: "cover" }} />

          <div style={{ padding: "15px" }}>
            <h2>{h.name}</h2>
            <p>💰 ₹{h.price}</p>
            <p>⭐ {h.rating}</p>
            <p>📍 {h.distance} km</p>
            <p>📅 {h.slots.join(", ")}</p>

            <button style={{
              marginTop: "10px",
              padding: "10px",
              background: "#2196F3",
              color: "white",
              border: "none",
              borderRadius: "8px"
            }}>
              Book Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}