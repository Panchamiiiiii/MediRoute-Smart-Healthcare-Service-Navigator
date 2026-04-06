import { useState } from "react";

export default function Slots() {

  const services = ["MRI", "CT Scan", "X-Ray", "Blood Test"];

  const timeSlots = [
    "8:30 AM", "9:00 AM", "9:30 AM", "10:00 AM",
    "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM",
    "12:30 PM", "1:00 PM"
  ];

  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [message, setMessage] = useState("");

  const bookAppointment = () => {
    if (!selectedDate || !selectedTime || !selectedService) {
      alert("Please select all details");
      return;
    }

    setMessage(
      `✅ Appointment confirmed for ${selectedService} on May ${selectedDate} at ${selectedTime}`
    );
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to right, #b68edd)",
      padding: "30px",
      fontFamily: "Segoe UI"
    }}>

      <h1 style={{ color: "black", textAlign: "center" }}>
         Book Appointment
      </h1>

      <div style={{
        maxWidth: "900px",
        margin: "auto",
        background: "white",
        padding: "20px",
        borderRadius: "15px",
        display: "flex",
        gap: "20px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
      }}>

        {/* CALENDAR */}
        <div style={{ flex: 1 }}>
          <h3>Select Date</h3>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: "8px"
          }}>
            {days.map(day => (
              <div
                key={day}
                onClick={() => setSelectedDate(day)}
                style={{
                  padding: "10px",
                  textAlign: "center",
                  borderRadius: "8px",
                  cursor: "pointer",
                  background:
                    selectedDate === day ? "#4CAF50" : "#f0f0f0",
                  color: selectedDate === day ? "white" : "black"
                }}
              >
                {day}
              </div>
            ))}
          </div>
        </div>

        {/* TIME SLOTS */}
        <div style={{ flex: 1 }}>
          <h3>Select Time</h3>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "10px"
          }}>
            {timeSlots.map((time, i) => (
              <button
                key={i}
                onClick={() => setSelectedTime(time)}
                style={{
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  background:
                    selectedTime === time ? "#4CAF50" : "white",
                  color: selectedTime === time ? "white" : "black",
                  cursor: "pointer"
                }}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* SERVICE SELECTION */}
      <div style={{
        maxWidth: "900px",
        margin: "20px auto",
        background: "white",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
      }}>

        <h3>Select Service</h3>

        <select
          onChange={(e) => setSelectedService(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px"
          }}
        >
          <option value="">Choose Service</option>
          {services.map((s, i) => (
            <option key={i}>{s}</option>
          ))}
        </select>

        <br /><br />

        <button
          onClick={bookAppointment}
          style={{
            width: "100%",
            padding: "12px",
            background: "#ff7e5f",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Book Now
        </button>

        {/* CONFIRMATION */}
        {message && (
          <p style={{
            marginTop: "15px",
            color: "green",
            fontWeight: "bold"
          }}>
            {message}
          </p>
        )}

      </div>

    </div>
  );
}