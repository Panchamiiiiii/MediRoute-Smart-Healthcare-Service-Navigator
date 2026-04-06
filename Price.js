export default function Price() {
  const data = [
    {
      hospital: "Apollo Diagnostics",
      service: "MRI Scan",
      price: 2500,
      doctor: "Dr. Sharma",
      speciality: "Radiologist"
    },
    {
      hospital: "City Scan Center",
      service: "CT Scan",
      price: 1800,
      doctor: "Dr. Mehta",
      speciality: "Imaging Specialist"
    },
    {
      hospital: "MedLife Labs",
      service: "Blood Test",
      price: 800,
      doctor: "Dr. Reddy",
      speciality: "Pathologist"
    },
    {
      hospital: "HealthPlus Center",
      service: "X-Ray",
      price: 500,
      doctor: "Dr. Khan",
      speciality: "Radiology Expert"
    }
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to right, #f5ff6a)",
      padding: "40px",
      fontFamily: "Arial"
    }}>

      <h1 style={{ color: "black", textAlign: "center" }}>
        💰 Price & Doctor Details
      </h1>

      <div style={{
        maxWidth: "900px",
        margin: "30px auto",
        background: "rgba(255,255,255,0.95)",
        borderRadius: "15px",
        padding: "20px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
      }}>

        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "left"
        }}>

          <thead>
            <tr style={{
              background: "#4CAF50",
              color: "white"
            }}>
              <th style={thStyle}>Hospital</th>
              <th style={thStyle}>Service</th>
              <th style={thStyle}>Price (₹)</th>
              <th style={thStyle}>Doctor</th>
              <th style={thStyle}>Speciality</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => (
              <tr key={index} style={{
                borderBottom: "1px solid #ddd",
                transition: "0.2s"
              }}
              onMouseOver={(e) => e.currentTarget.style.background = "#f9f9f9"}
              onMouseOut={(e) => e.currentTarget.style.background = "white"}
              >
                <td style={tdStyle}>{item.hospital}</td>
                <td style={tdStyle}>{item.service}</td>
                <td style={{ ...tdStyle, color: "green", fontWeight: "bold" }}>
                  ₹{item.price}
                </td>
                <td style={tdStyle}>{item.doctor}</td>
                <td style={tdStyle}>{item.speciality}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

// Styles
const thStyle = {
  padding: "12px",
  fontSize: "16px"
};

const tdStyle = {
  padding: "12px",
  fontSize: "15px"
};